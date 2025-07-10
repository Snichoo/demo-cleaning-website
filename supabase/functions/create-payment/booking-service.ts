// Booking service for database operations

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[BOOKING-SERVICE] ${step}${detailsStr}`);
};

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

export class BookingService {
  private supabase: any;

  constructor() {
    this.supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );
  }

  async createBooking(bookingData: BookingData, customerId: string, paymentIdOrSubscriptionId: string, paymentStatus: string, paymentType: string): Promise<any> {
    const bookingRecord = {
      ...bookingData,
      stripe_customer_id: customerId,
      payment_type: paymentType,
      payment_status: paymentStatus,
      discount_percentage: bookingData.discount_percentage || 0
    };

    // Store payment ID in appropriate field based on payment type
    if (paymentType === 'one_time') {
      bookingRecord.stripe_payment_intent_id = paymentIdOrSubscriptionId;
    } else {
      bookingRecord.stripe_subscription_id = paymentIdOrSubscriptionId;
    }

    logStep("Attempting to create booking record", { 
      recordKeys: Object.keys(bookingRecord),
      isFlexibleValue: bookingRecord.is_flexible,
      isFlexibleType: typeof bookingRecord.is_flexible,
      paymentType
    });

    const { data: booking, error: bookingError } = await this.supabase
      .from("bookings")
      .insert(bookingRecord)
      .select()
      .single();

    if (bookingError) {
      logStep("ERROR creating booking", { 
        error: bookingError,
        code: bookingError.code,
        message: bookingError.message,
        details: bookingError.details
      });
      throw new Error(`Failed to create booking: ${bookingError.message}`);
    }

    logStep("Booking created successfully", { bookingId: booking.id });
    return booking;
  }

  async updateBookingWithPaymentId(bookingId: string, paymentIdOrSubscriptionId: string, paymentType: string): Promise<void> {
    logStep("Updating booking with payment details", { bookingId, paymentIdOrSubscriptionId, paymentType });
    
    const updateData: any = {
      updated_at: new Date().toISOString()
    };

    // Update appropriate field based on payment type
    if (paymentType === 'one_time') {
      updateData.stripe_payment_intent_id = paymentIdOrSubscriptionId;
    } else {
      updateData.stripe_subscription_id = paymentIdOrSubscriptionId;
    }
    
    const { error } = await this.supabase
      .from("bookings")
      .update(updateData)
      .eq("id", bookingId);

    if (error) {
      logStep("ERROR updating booking with payment details", { error });
      throw new Error(`Failed to update booking: ${error.message}`);
    }

    logStep("Booking updated with payment details successfully");
  }
}