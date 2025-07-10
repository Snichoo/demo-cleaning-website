-- Add payment tracking fields to bookings table
ALTER TABLE public.bookings 
ADD COLUMN IF NOT EXISTS stripe_payment_method_id TEXT,
ADD COLUMN IF NOT EXISTS stripe_payment_intent_id TEXT,
ADD COLUMN IF NOT EXISTS authorization_date TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS capture_date TIMESTAMPTZ,
ADD COLUMN IF NOT EXISTS payment_error TEXT;

-- Update payment_status to have more specific states
-- Current values: 'pending', but we need more granular states
-- 'payment_method_saved' -> card details collected, waiting for authorization
-- 'authorized' -> payment authorized (hold placed)
-- 'captured' -> payment captured (charged)
-- 'authorization_failed' -> failed to authorize
-- 'capture_failed' -> failed to capture
-- 'expired' -> authorization expired

-- Create function to update updated_at timestamp (if not exists)
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for bookings table if not exists
DROP TRIGGER IF EXISTS update_bookings_updated_at ON public.bookings;
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();