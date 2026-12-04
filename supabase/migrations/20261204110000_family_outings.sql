create table public.omra_outings (
 room text not null default omra_private.token_id('x-omra-room'),
 member text not null default omra_private.token_id('x-omra-member'),
 id uuid not null default gen_random_uuid(),
 kind text not null check (kind in ('meet','plan')),
 label text not null check (length(trim(label)) between 1 and 110),
 at_time timestamptz not null, lat float8 not null check(lat between -90 and 90),
 lon float8 not null check(lon between -180 and 180),
 note text not null default '' check(length(note)<=500),
 created timestamptz not null default now(),
 primary key(room,id), foreign key(room,member) references public.omra_people on delete cascade
);
create index omra_outings_date on public.omra_outings(room,at_time);
create table public.omra_attendance (
 room text not null default omra_private.token_id('x-omra-room'),
 member text not null default omra_private.token_id('x-omra-member'),
 outing uuid not null,
 primary key(room,member,outing),
 foreign key(room,outing) references public.omra_outings(room,id) on delete cascade,
 foreign key(room,member) references public.omra_people on delete cascade
);
do $$
declare tbl text;
begin
 foreach tbl in array array['omra_outings','omra_attendance'] loop
  execute format('alter table public.%I enable row level security',tbl);
  execute format('revoke all on public.%I from public,anon,authenticated',tbl);
  execute format('grant select,insert,delete on public.%I to anon',tbl);
  execute format('create policy family_read on public.%I for select to anon using (room=(select omra_private.token_id(''x-omra-room'')) and exists(select 1 from public.omra_people p where p.room=(select omra_private.token_id(''x-omra-room'')) and p.member=(select omra_private.token_id(''x-omra-member''))))',tbl);
  execute format('create policy family_insert on public.%I for insert to anon with check(room=(select omra_private.token_id(''x-omra-room'')) and member=(select omra_private.token_id(''x-omra-member'')))',tbl);
  execute format('create policy family_remove on public.%I for delete to anon using(room=(select omra_private.token_id(''x-omra-room'')) and member=(select omra_private.token_id(''x-omra-member'')))',tbl);
 end loop;
end $$;
notify pgrst,'reload schema';
