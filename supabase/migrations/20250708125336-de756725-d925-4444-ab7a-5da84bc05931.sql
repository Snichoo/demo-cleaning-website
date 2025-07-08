-- Create bookings table to store booking information and payment status
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  
  -- Booking details
  service_type TEXT NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  laundries INTEGER,
  storeys INTEGER,
  
  -- Selected extras (stored as JSON)
  extras JSONB DEFAULT '[]'::jsonb,
  
  -- Frequency and pricing
  frequency TEXT NOT NULL, -- 'One Time', 'Weekly', 'Fortnightly', 'Monthly'
  subtotal_cents INTEGER NOT NULL,
  gst_cents INTEGER NOT NULL,
  total_cents INTEGER NOT NULL,
  discount_percentage INTEGER DEFAULT 0,
  
  -- Scheduling
  preferred_date DATE,
  preferred_time TEXT,
  is_flexible BOOLEAN DEFAULT false,
  
  -- Contact information
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  
  -- Address
  unit_number TEXT,
  street_address TEXT NOT NULL,
  suburb TEXT NOT NULL,
  postcode TEXT NOT NULL,
  state TEXT NOT NULL,
  
  -- Additional information
  entry_method TEXT,
  parking_info TEXT,
  pets_info TEXT,
  bond_clean_info TEXT,
  special_notes TEXT,
  
  -- Payment information
  stripe_customer_id TEXT,
  stripe_session_id TEXT,
  stripe_subscription_id TEXT,
  payment_status TEXT DEFAULT 'pending', -- 'pending', 'paid', 'failed', 'cancelled'
  payment_type TEXT, -- 'one_time', 'subscription'
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Create policies for bookings
CREATE POLICY "Users can view their own bookings" 
ON public.bookings 
FOR SELECT 
USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Anyone can create bookings" 
ON public.bookings 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Edge functions can update bookings" 
ON public.bookings 
FOR UPDATE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_bookings_updated_at
BEFORE UPDATE ON public.bookings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better performance
CREATE INDEX idx_bookings_email ON public.bookings(email);
CREATE INDEX idx_bookings_payment_status ON public.bookings(payment_status);
CREATE INDEX idx_bookings_stripe_session_id ON public.bookings(stripe_session_id);
CREATE INDEX idx_bookings_created_at ON public.bookings(created_at DESC);