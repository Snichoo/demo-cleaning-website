-- The hold/capture flow has no notion of Stripe subscriptions or one-time vs.
-- recurring payment types. Drop the legacy columns so nothing in the codebase
-- can accidentally read or write them.

ALTER TABLE public.bookings
  DROP COLUMN IF EXISTS stripe_subscription_id,
  DROP COLUMN IF EXISTS payment_type;
