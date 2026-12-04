create table public.omra_alerts (
  room text not null, member text not null, id uuid not null unique, name text not null,
  created timestamptz not null default now(), closed boolean not null default false,
  lat double precision, lon double precision, accuracy double precision, measured timestamptz,
  primary key(room,member), foreign key(room,member) references public.omra_people on delete cascade,
  check(lat between -90 and 90 and lon between -180 and 180 and accuracy between 0 and 1000000)
);
alter table public.omra_alerts enable row level security;
revoke all on public.omra_alerts from public,anon,authenticated;
grant select on public.omra_alerts to anon;
create policy family_active_alerts on public.omra_alerts for select to anon using (
  room=(select omra_private.token_id('x-omra-room')) and not closed and created>now()-interval '1 hour'
  and exists(select 1 from public.omra_people p where p.room=(select omra_private.token_id('x-omra-room'))
      and p.member=(select omra_private.token_id('x-omra-member')))
);
create table omra_private.alert_key(singleton boolean primary key check(singleton), jwk jsonb not null);
create table omra_private.alert_phones (
  room text not null, member text not null, endpoint text unique not null,
  primary key(room,member), foreign key(room,member) references public.omra_people on delete cascade
);
create table omra_private.alert_deliveries (
  alert uuid references public.omra_alerts(id) on delete cascade on update cascade,
  endpoint text references omra_private.alert_phones(endpoint) on delete cascade on update cascade,
  accepted boolean not null default false, attempted timestamptz, primary key(alert,endpoint)
);
revoke all on omra_private.alert_phones,omra_private.alert_deliveries,omra_private.alert_key from public,anon,authenticated;
grant usage on schema omra_private to service_role;
grant select,insert,update,delete on omra_private.alert_phones,omra_private.alert_deliveries,omra_private.alert_key,public.omra_alerts to service_role;
grant select on public.omra_people to service_role;

create function public.omra_alarm_operation(r text,m text,op text,args jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare who text; event_id uuid; current_alert public.omra_alerts%rowtype; result jsonb; sample_time timestamptz;
begin
  select name into who from public.omra_people where room=r and member=m;
  if not found then raise insufficient_privilege; end if;
  if op='key' then
    if args ? 'jwk' then insert into omra_private.alert_key values(true,args->'jwk') on conflict do nothing; end if;
    return (select jwk from omra_private.alert_key where singleton);
  elsif op='register' then
    insert into omra_private.alert_phones values(r,m,args->>'endpoint')
      on conflict(room,member) do update set endpoint=excluded.endpoint;
    return 'true';
  elsif op='disable' then
    delete from omra_private.alert_phones where room=r and member=m;
    return 'true';
  end if;
  event_id:=(args->>'id')::uuid;
  perform pg_advisory_xact_lock(hashtextextended(r||m,0));
  select * into current_alert from public.omra_alerts where room=r and member=m;
  if op='start' then
    if current_alert.id is not null and not current_alert.closed and current_alert.created>now()-interval '1 hour' then
      return to_jsonb(current_alert.id);
    end if;
    if current_alert.created>now()-interval '60 seconds' then raise exception 'cooldown'; end if;
    delete from public.omra_alerts where room=r and member=m;
    insert into public.omra_alerts(room,member,id,name) values(r,m,event_id,who);
    insert into omra_private.alert_deliveries(alert,endpoint)
      select event_id,endpoint from omra_private.alert_phones where room=r and member<>m;
    return to_jsonb(event_id);
  end if;
  if current_alert.id is distinct from event_id or current_alert.closed or current_alert.created<=now()-interval '1 hour' then raise exception 'inactive'; end if;
  if op='fix' then
    sample_time:=(args->>'measured')::timestamptz;
    if sample_time between now()-interval '5 minutes' and now()+interval '30 seconds'
       and (current_alert.measured is null or sample_time>=current_alert.measured) then
      update public.omra_alerts set lat=(args->>'lat')::float8,lon=(args->>'lon')::float8,
        accuracy=(args->>'accuracy')::float8,measured=sample_time where id=event_id;
    end if;
  elsif op='resolve' then
    update public.omra_alerts set closed=true,lat=null,lon=null,accuracy=null,measured=null where id=event_id;
    delete from omra_private.alert_deliveries where alert=event_id;
  elsif op='claim' then
    with leased as (update omra_private.alert_deliveries set attempted=now() where alert=event_id and not accepted
       and (attempted is null or attempted<now()-interval '20 seconds') returning endpoint)
      select coalesce(jsonb_agg(endpoint),'[]') into result from leased;
    return result;
  elsif op='outcome' then
    update omra_private.alert_deliveries set accepted=true where alert=event_id and endpoint in (select jsonb_array_elements_text(args->'accepted'));
    delete from omra_private.alert_phones where room=r and endpoint in (select jsonb_array_elements_text(args->'gone'));
    select jsonb_build_object('enabled',count(*),'accepted',count(*) filter(where accepted)) into result from omra_private.alert_deliveries where alert=event_id;
    return result;
  else raise exception 'bad operation'; end if;
  return 'true';
end $$;
revoke all on function public.omra_alarm_operation(text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.omra_alarm_operation(text,text,text,jsonb) to service_role;
select cron.schedule('omra-expire-alerts','*/10 * * * *','delete from public.omra_alerts where created<=now()-interval ''1 hour''');
notify pgrst,'reload schema';
