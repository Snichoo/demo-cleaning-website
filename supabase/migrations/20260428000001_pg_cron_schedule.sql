-- Schedule the place-holds and capture-payments edge functions via pg_cron.
--
-- pg_cron runs on the database's UTC clock. Defaults below: place-holds at
-- 08:00 UTC, capture-payments at 09:00 UTC. Adjust if you want them to fire
-- at a different Sydney local time.

CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Drop any prior schedules so this migration is re-runnable.
SELECT cron.unschedule(jobid)
FROM cron.job
WHERE jobname IN ('place-holds-daily', 'capture-payments-daily', 'generate-recurring-daily');

SELECT cron.schedule(
  'place-holds-daily',
  '0 8 * * *',
  $$
  SELECT net.http_post(
    url := 'https://bqnvyjnrmkrxachwdvuf.supabase.co/functions/v1/place-holds',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxbnZ5am5ybWtyeGFjaHdkdnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NzY4MjYsImV4cCI6MjA2NzU1MjgyNn0.MuSnHQk0g1S_oR8dNjLVQ6ayw90syXwSQk_Tdy04bIw'
    ),
    body := '{}'::jsonb
  );
  $$
);

SELECT cron.schedule(
  'capture-payments-daily',
  '0 9 * * *',
  $$
  SELECT net.http_post(
    url := 'https://bqnvyjnrmkrxachwdvuf.supabase.co/functions/v1/capture-payments',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxbnZ5am5ybWtyeGFjaHdkdnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NzY4MjYsImV4cCI6MjA2NzU1MjgyNn0.MuSnHQk0g1S_oR8dNjLVQ6ayw90syXwSQk_Tdy04bIw'
    ),
    body := '{}'::jsonb
  );
  $$
);
