-- ghl-calls-sync ran once a day (19:00 UTC = 6am Melbourne), so same-day GHL
-- calls were invisible to meeting reconciliation until the next morning.
-- The export-based sync is cheap (one paged request per run), so run it every
-- 30 minutes. Re-runnable: drops the old daily job and the new one by name.
do $$
begin
  if exists (select 1 from cron.job where jobname = 'ghl-calls-sync-daily') then
    perform cron.unschedule('ghl-calls-sync-daily');
  end if;
  if exists (select 1 from cron.job where jobname = 'ghl-calls-sync') then
    perform cron.unschedule('ghl-calls-sync');
  end if;
end $$;

select cron.schedule(
  'ghl-calls-sync',
  '*/30 * * * *',
  $cron$
  SELECT net.http_post(
    url := 'https://xhcvwhcpaeetmmzkuwyw.supabase.co/functions/v1/ghl-calls-sync',
    headers := '{"Content-Type":"application/json"}'::jsonb,
    body := '{"action":"sync"}'::jsonb,
    timeout_milliseconds := 120000
  );
  $cron$
);
