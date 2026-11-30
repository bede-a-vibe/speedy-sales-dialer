-- ghl-appointments-sync ran once a day (13:00 UTC = midnight Melbourne), so
-- same-day GHL moves, cancels and new bookings never reached the dialer (or
-- its mirror trigger) until the next night. The mirror trigger only acts when
-- an event's time or status changes, so re-upserting unchanged events is a
-- no-op for pipeline_items. Run every 30 minutes. Applied live 30 Nov 2026.
select cron.alter_job(
  (select jobid from cron.job where jobname = 'ghl-appointments-sync'),
  schedule := '*/30 * * * *'
);
