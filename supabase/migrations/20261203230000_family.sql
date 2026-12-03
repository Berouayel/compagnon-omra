create schema if not exists omra_private;
revoke all on schema omra_private from public;
grant usage on schema omra_private to anon;
create or replace function omra_private.token_id(header_name text) returns text language sql stable security invoker set search_path='' as $$
 select case when token ~ '^[a-f0-9]{64}$' then encode(sha256(convert_to(token,'UTF8')),'hex') end
 from (select nullif(current_setting('request.headers',true),'')::jsonb ->> header_name as token) t
$$;
revoke all on function omra_private.token_id(text) from public;
grant execute on function omra_private.token_id(text) to anon;
create table public.omra_people (
 room text not null default omra_private.token_id('x-omra-room'),
 member text not null default omra_private.token_id('x-omra-member'),
 name text not null check(length(trim(name)) between 1 and 40),
 primary key(room,member), joined_at timestamptz not null default now()
);
create table public.omra_positions (
 room text not null default omra_private.token_id('x-omra-room'),
 member text not null default omra_private.token_id('x-omra-member'),
 lat float8 not null check(lat between -90 and 90), lon float8 not null check(lon between -180 and 180),
 accuracy float8 not null check(accuracy between 0 and 1000000), measured timestamptz not null,
 expires timestamptz not null check(expires <= now()+interval '8 hours 1 minute' and measured <= now()+interval '2 minutes' and measured < expires),
 primary key(room,member),foreign key(room,member) references public.omra_people on delete cascade
);
create table public.omra_plans (
 room text not null default omra_private.token_id('x-omra-room'),
 member text not null default omra_private.token_id('x-omra-member'),
 day date not null, body text not null check(length(trim(body)) between 1 and 800),
 primary key(room,member,day),foreign key(room,member) references public.omra_people on delete cascade
);
do $block$
declare tbl text;
begin
 foreach tbl in array array['omra_people','omra_positions','omra_plans'] loop
 execute format('alter table public.%I enable row level security',tbl);
 execute format('revoke all on public.%I from public,anon,authenticated',tbl);
 execute format('grant select,insert,update,delete on public.%I to anon',tbl);
 execute format('create policy room_read on public.%I for select to anon using (room=(select omra_private.token_id(''x-omra-room'')) %s)',tbl,case when tbl='omra_positions' then 'and expires>now()' else '' end);
 execute format('create policy own_insert on public.%I for insert to anon with check (room=(select omra_private.token_id(''x-omra-room'')) and member=(select omra_private.token_id(''x-omra-member'')))',tbl);
 execute format('create policy own_update on public.%I for update to anon using (room=(select omra_private.token_id(''x-omra-room'')) and member=(select omra_private.token_id(''x-omra-member''))) with check (room=(select omra_private.token_id(''x-omra-room'')) and member=(select omra_private.token_id(''x-omra-member'')))',tbl);
 execute format('create policy own_delete on public.%I for delete to anon using (room=(select omra_private.token_id(''x-omra-room'')) and member=(select omra_private.token_id(''x-omra-member'')))',tbl);
 end loop;
end $block$;
create extension if not exists pg_cron;
select cron.schedule('omra-expire','*/10 * * * *',$clean$delete from public.omra_positions where expires<=now(); delete from public.omra_plans where day<(now() at time zone 'Asia/Riyadh')::date-1; delete from public.omra_people where joined_at < now()-interval '45 days';$clean$);
notify pgrst,'reload schema';
