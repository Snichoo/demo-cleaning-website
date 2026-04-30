-- Move bookings to "save card now, hold 48h before service, capture 1 day after" flow.
-- Each row in `bookings` represents one one-off service. Recurring/subscription
-- behavior is intentionally not supported — every booking is a single occurrence.

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS stripe_payment_method_id TEXT,
  ADD COLUMN IF NOT EXISTS stripe_setup_intent_id TEXT,
  ADD COLUMN IF NOT EXISTS stripe_payment_intent_id TEXT,
  ADD COLUMN IF NOT EXISTS hold_placed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS captured_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS last_payment_error TEXT,
  ADD COLUMN IF NOT EXISTS card_recovery_email_sent_at TIMESTAMPTZ;

-- payment_status state machine for the new flow:
--   pending_card_save -> SetupIntent created, awaiting client confirmation
--   card_saved        -> SetupIntent succeeded, awaiting hold window
--   hold_placed       -> Manual-capture PaymentIntent created (funds reserved)
--   hold_failed       -> Off-session PI attempt failed (card declined / expired)
--   cancelled         -> Booking cancelled; PI voided if it had been placed
--   captured          -> Funds captured after service completion
--   capture_failed    -> Capture call returned an error (rare)
COMMENT ON COLUMN public.bookings.payment_status IS
  'State machine: pending_card_save | card_saved | hold_placed | hold_failed | cancelled | captured | capture_failed';

-- Indexes the cron jobs need to scan efficiently.
CREATE INDEX IF NOT EXISTS idx_bookings_status_date
  ON public.bookings(payment_status, preferred_date);

CREATE INDEX IF NOT EXISTS idx_bookings_payment_intent
  ON public.bookings(stripe_payment_intent_id);
