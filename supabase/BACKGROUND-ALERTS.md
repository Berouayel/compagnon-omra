# V61 – Background alerts
The existing authenticated Supabase job calls haramain-updates every 15 minutes. It also checks the public city bulletin for fresh NCM warnings; regular forecasts, news and events are never pushed. GitHub Actions refreshes that bulletin on a best-effort 15-minute schedule. The source may be unavailable or delayed, and no absence of warnings is inferred from failure. Push delivery requires an opted-in device with connectivity and OS/browser permissions. No changes to Nusuk or family SOS. The existing encrypted Web Push subscription system and delivery deduplication are preserved.

Production scheduling: `select cron.alter_job(3, schedule := '2,17,32,47 * * * *');` (verify the job ID/name before applying to another project).
