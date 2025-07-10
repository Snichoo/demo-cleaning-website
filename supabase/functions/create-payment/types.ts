export interface BookingData {
  service_type: string;
  bedrooms?: number;
  bathrooms?: number;
  laundries?: number;
  storeys?: number;
  extras?: any[];
  frequency: string;
  subtotal_cents: number;
  gst_cents: number;
  total_cents: number;
  discount_percentage?: number;
  preferred_date?: string;
  preferred_time?: string;
  is_flexible?: boolean;
  first_name: string;
  last_name: string;
  email: string;
  mobile?: string;
  unit_number?: string;
  street_address: string;
  suburb: string;
  postcode: string;
  state: string;
  entry_method?: string;
  parking_info?: string;
  pets_info?: string;
  bond_clean_info?: string;
  special_notes?: string;
}

export interface CreatePaymentRequest {
  bookingData: BookingData;
  paymentMethodId: string;
}