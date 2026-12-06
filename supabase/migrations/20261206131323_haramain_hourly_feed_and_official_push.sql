create extension if not exists pg_net with schema extensions;

create table omra_private.haramain_control (
  singleton boolean primary key default true check(singleton),
  token_hash text not null,
  last_run timestamptz not null default '-infinity'
);
create table omra_private.haramain_feed (
  singleton boolean primary key default true check(singleton),
  data jsonb not null
);
create table omra_private.haramain_phones (
  endpoint text primary key, owner_token text not null, p256dh text not null, auth text not null,
  lang text not null check(lang in ('fr','ar')), touched timestamptz not null default now()
);
create table omra_private.haramain_notices (
  id text primary key, data jsonb not null, expires timestamptz not null
);
create table omra_private.haramain_deliveries (
  id text references omra_private.haramain_notices on delete cascade,
  endpoint text references omra_private.haramain_phones on delete cascade,
  attempts int not null default 0, tried timestamptz, delivered boolean not null default false,
  primary key(id,endpoint)
);
revoke all on omra_private.haramain_control,omra_private.haramain_feed,omra_private.haramain_phones,
  omra_private.haramain_notices,omra_private.haramain_deliveries from public,anon,authenticated;
grant select,insert,update,delete on omra_private.haramain_control,omra_private.haramain_feed,omra_private.haramain_phones,
  omra_private.haramain_notices,omra_private.haramain_deliveries to service_role;
select vault.create_secret(encode(extensions.gen_random_bytes(32),'hex'),'omra_haramain_cron_token');
insert into omra_private.haramain_control(token_hash)
select encode(extensions.digest(decrypted_secret,'sha256'),'hex') from vault.decrypted_secrets where name='omra_haramain_cron_token';

create function public.omra_haramain(op text,args jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare item jsonb; inserted text; results jsonb;
begin
  case op
  when 'key' then
    if args ? 'jwk' then insert into omra_private.alert_key values(true,args->'jwk') on conflict do nothing; end if;
    return (select jwk from omra_private.alert_key where singleton);
  when 'lease' then
    update omra_private.haramain_control set last_run=now()
    where token_hash=args->>'token' and last_run<now()-interval '10 minutes';
    return to_jsonb(found);
  when 'read' then
    return coalesce((select data from omra_private.haramain_feed where singleton),
      '{"checked":null,"sources":{},"news":[],"crowd":{},"alerts":[],"services":[]}'::jsonb);
  when 'subscribe' then
    insert into omra_private.haramain_phones(endpoint,owner_token,p256dh,auth,lang)
    values(args->>'endpoint',args->>'owner',args->>'p256dh',args->>'auth',args->>'lang')
    on conflict(endpoint) do update set p256dh=excluded.p256dh, auth=excluded.auth, lang=excluded.lang, touched=now()
    where haramain_phones.owner_token=excluded.owner_token;
    return to_jsonb(found);
  when 'disable' then
    delete from omra_private.haramain_phones where endpoint=args->>'endpoint' and owner_token=args->>'owner';
  when 'store' then
    insert into omra_private.haramain_feed(data) values(args->'data') on conflict(singleton) do update set data=excluded.data;
    delete from omra_private.haramain_phones where touched<now()-interval '180 days';
    delete from omra_private.haramain_notices where expires<now()-interval '14 days';
    for item in select value from jsonb_array_elements(args->'notices') loop
      inserted:=null;
      insert into omra_private.haramain_notices(id,data,expires) values(item->>'id',item,(item->>'expires')::timestamptz)
      on conflict do nothing returning id into inserted;
      if inserted is not null then
        insert into omra_private.haramain_deliveries(id,endpoint) select inserted,endpoint from omra_private.haramain_phones;
      end if;
    end loop;
  when 'claim' then
    with pending as (
      select d.id,d.endpoint from omra_private.haramain_deliveries d
      join omra_private.haramain_notices n using(id)
      where d.delivered=false and d.attempts<3 and n.expires>now() and (d.tried is null or d.tried<now()-interval '10 minutes')
      order by d.id,d.endpoint limit 40 for update of d skip locked
    ), claimed as (
      update omra_private.haramain_deliveries d set attempts=attempts+1,tried=now() from pending p
      where (p.id,p.endpoint)=(d.id,d.endpoint) returning d.id,d.endpoint
    )
    select coalesce(jsonb_agg(jsonb_build_object('id',c.id,'endpoint',p.endpoint,'auth',p.auth,
      'p256dh',p.p256dh,'lang',p.lang,'notice',n.data)),'[]')
    into results from claimed c join omra_private.haramain_phones p using(endpoint)
    join omra_private.haramain_notices n using(id);
    return results;
  when 'delivered' then
    update omra_private.haramain_deliveries set delivered=true where id=args->>'id' and endpoint=args->>'endpoint';
  when 'gone' then
    delete from omra_private.haramain_phones where endpoint=args->>'endpoint';
  else raise exception 'unsupported operation';
  end case;
  return 'true';
end $$;
revoke all on function public.omra_haramain(text,jsonb) from public,anon,authenticated;
grant execute on function public.omra_haramain(text,jsonb) to service_role;
notify pgrst,'reload schema';

select cron.schedule('omra-haramain-hourly','11 * * * *',$task$
  select net.http_post(
    url:='https://hvepavqknzwvkihjzklp.supabase.co/functions/v1/haramain-updates',
    headers:=jsonb_build_object('Content-Type','application/json','Authorization','Bearer '||
      (select decrypted_secret from vault.decrypted_secrets where name='omra_haramain_cron_token')),
    body:='{"op":"run"}'::jsonb,timeout_milliseconds:=45000
  )
$task$);
