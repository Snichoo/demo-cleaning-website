-- Enable pg_cron extension for scheduled jobs
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Enable pg_net extension for HTTP requests
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Schedule authorization job to run daily at 6 AM UTC
-- This will check for bookings 2 days from now and authorize payments
SELECT cron.schedule(
  'authorize-payments-daily',
  '0 6 * * *', -- Every day at 6 AM UTC
  $$
  SELECT
    net.http_post(
        url:='https://bqnvyjnrmkrxachwdvuf.supabase.co/functions/v1/authorize-payments',
        headers:='{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxbnZ5am5ybWtyeGFjaHdkdnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NzY4MjYsImV4cCI6MjA2NzU1MjgyNn0.MuSnHQk0g1S_oR8dNjLVQ6ayw90syXwSQk_Tdy04bIw"}'::jsonb,
        body:='{"scheduled": true}'::jsonb
    ) as request_id;
  $$
);

-- Schedule capture job to run daily at 7 AM UTC
-- This will check for bookings from yesterday and capture authorized payments
SELECT cron.schedule(
  'capture-payments-daily',
  '0 7 * * *', -- Every day at 7 AM UTC
  $$
  SELECT
    net.http_post(
        url:='https://bqnvyjnrmkrxachwdvuf.supabase.co/functions/v1/capture-payments',
        headers:='{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJxbnZ5am5ybWtyeGFjaHdkdnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NzY4MjYsImV4cCI6MjA2NzU1MjgyNn0.MuSnHQk0g1S_oR8dNjLVQ6ayw90syXwSQk_Tdy04bIw"}'::jsonb,
        body:='{"scheduled": true}'::jsonb
    ) as request_id;
  $$
);