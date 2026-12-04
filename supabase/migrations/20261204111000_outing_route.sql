alter table public.omra_outings add column route text check (route in ('medinaMakkah','medinaBadrMakkah','makkahJeddah'));
notify pgrst,'reload schema';
