-- A phone enabled during an active alert can receive the sender's next delivery retry.
create function omra_private.include_new_alarm_phone() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 insert into omra_private.alert_deliveries(alert,endpoint)
 select id,new.endpoint from public.omra_alerts
 where room=new.room and member<>new.member and not closed and created>now()-interval '1 hour'
 on conflict do nothing;
 return new;
end $$;
revoke all on function omra_private.include_new_alarm_phone() from public,anon,authenticated;
grant execute on function omra_private.include_new_alarm_phone() to service_role;
create trigger include_new_alarm_phone after insert or update of endpoint on omra_private.alert_phones
for each row execute function omra_private.include_new_alarm_phone();
