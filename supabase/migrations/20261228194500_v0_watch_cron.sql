-- v0-watch every 5 minutes, 08:30-16:25 IST, Mon-Fri (same header pattern as the old paper-trader job; the token stays in the table).
select cron.schedule('v0-watch-every-5-min', '*/5 3-10 * * 1-5', $$
  select net.http_post(
    url := 'https://emxhhxvtbjsjtjacbike.supabase.co/functions/v1/v0-watch',
    headers := jsonb_build_object('Content-Type','application/json','x-job-token',(select token from public.internal_job_tokens where name = 'cron')),
    body := '{}'::jsonb
  );
$$);
