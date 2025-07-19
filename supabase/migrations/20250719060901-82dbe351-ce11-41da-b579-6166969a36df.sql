-- Add missing coupon_discount_percentage column to bookings table
ALTER TABLE public.bookings 
ADD COLUMN IF NOT EXISTS coupon_discount_percentage integer DEFAULT 0;