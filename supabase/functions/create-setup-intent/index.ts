// Initiates a booking. Creates (a) the Stripe Customer, (b) the SetupIntent
// the client will confirm, and (c) the booking row in `pending_card_save`
// state. We persist the booking row BEFORE the client confirms the SetupIntent
// so a 3DS redirect cannot orphan us — the row is already there to be
// finalized on return via `create-payment`.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { getStripe, findOrCreateCustomer } from "../_shared/stripe.ts";
import { getServiceClient } from "../_shared/supabase.ts";
import { sendDiagnosticEmail } from "../_shared/emails.ts";

interface BookingData {
  service_type: string;
  bedrooms?: number;
  bathrooms?: number;
  laundries?: number;
  storeys?: number;
  extras?: unknown[];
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

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[CREATE-SETUP-INTENT] ${step}${d}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const bookingData = body.bookingData as BookingData | undefined;
    if (!bookingData?.email) return jsonResponse({ error: "bookingData with email is required" }, 400);

    const stripe = getStripe();
    const name = bookingData.first_name && bookingData.last_name
      ? `${bookingData.first_name} ${bookingData.last_name}`
      : undefined;
    const customerId = await findOrCreateCustomer(stripe, bookingData.email, name);

    const setupIntent = await stripe.setupIntents.create({
      customer: customerId,
      payment_method_types: ["card"],
      usage: "off_session",
    });

    log("SetupIntent created", { setupIntentId: setupIntent.id, customerId });

    const supabase = getServiceClient();

    const insertRow: Record<string, unknown> = {
      service_type: bookingData.service_type,
      bedrooms: bookingData.bedrooms,
      bathrooms: bookingData.bathrooms,
      laundries: bookingData.laundries,
      storeys: bookingData.storeys,
      extras: bookingData.extras ?? [],
      frequency: bookingData.frequency,
      subtotal_cents: bookingData.subtotal_cents,
      gst_cents: bookingData.gst_cents,
      total_cents: bookingData.total_cents,
      discount_percentage: bookingData.discount_percentage ?? 0,
      preferred_date: bookingData.preferred_date,
      preferred_time: bookingData.preferred_time,
      is_flexible: bookingData.is_flexible ?? false,
      first_name: bookingData.first_name,
      last_name: bookingData.last_name,
      email: bookingData.email,
      mobile: bookingData.mobile,
      unit_number: bookingData.unit_number,
      street_address: bookingData.street_address,
      suburb: bookingData.suburb,
      postcode: bookingData.postcode,
      state: bookingData.state,
      entry_method: bookingData.entry_method,
      parking_info: bookingData.parking_info,
      pets_info: bookingData.pets_info,
      bond_clean_info: bookingData.bond_clean_info,
      special_notes: bookingData.special_notes,
      stripe_customer_id: customerId,
      stripe_setup_intent_id: setupIntent.id,
      payment_status: "pending_card_save",
    };

    const { data: booking, error } = await supabase
      .from("bookings")
      .insert(insertRow)
      .select()
      .single();
    if (error) throw new Error(`Failed to create booking row: ${error.message}`);

    log("Booking row inserted", { bookingId: booking.id });

    return jsonResponse({
      clientSecret: setupIntent.client_secret,
      setupIntentId: setupIntent.id,
      customerId,
      booking_id: booking.id,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log("ERROR", { message });
    sendDiagnosticEmail({
      stage: "create-setup-intent",
      severity: "error",
      message,
      context: { stack: err instanceof Error ? err.stack : null },
    }).catch(() => {});
    return jsonResponse({ error: message }, 500);
  }
});
