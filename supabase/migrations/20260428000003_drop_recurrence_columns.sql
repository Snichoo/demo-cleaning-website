-- The recurrence/parent-booking concept has been removed. Drop the columns,
-- index, and cron job that supported it so the remote schema matches the
-- simplified hold/capture flow.

DROP INDEX IF EXISTS public.idx_bookings_parent;

ALTER TABLE public.bookings
  DROP COLUMN IF EXISTS parent_booking_id,
  DROP COLUMN IF EXISTS recurrence_until;

DO $$
BEGIN
  PERFORM cron.unschedule(jobid)
  FROM cron.job
  WHERE jobname = 'generate-recurring-daily';
EXCEPTION WHEN undefined_table OR undefined_function THEN
  -- pg_cron not installed yet; nothing to clean up.
  NULL;
END $$;
