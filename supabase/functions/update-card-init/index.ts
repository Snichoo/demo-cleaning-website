// Mints a SetupIntent for an existing booking's customer so they can update
// their saved card. Used by /booking/update-card after a hold_failed email.
//
// Auth: takes booking_id alone — same posture as the booking flow itself.
// The endpoint only returns a SetupIntent client secret scoped to the
// customer that already exists in our records; it cannot be used to charge.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { getStripe } from "../_shared/stripe.ts";
import { getServiceClient } from "../_shared/supabase.ts";
import { sendDiagnosticEmail } from "../_shared/emails.ts";

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[UPDATE-CARD-INIT] ${step}${d}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { booking_id } = await req.json();
    if (!booking_id) return jsonResponse({ error: "booking_id is required" }, 400);

    const supabase = getServiceClient();
    const { data: booking, error } = await supabase
      .from("bookings")
      .select("id, stripe_customer_id, payment_status, first_name, preferred_date")
      .eq("id", booking_id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!booking) return jsonResponse({ error: "Booking not found" }, 404);
    if (!booking.stripe_customer_id) {
      return jsonResponse({ error: "Booking has no Stripe customer" }, 400);
    }
    if (booking.payment_status === "captured" || booking.payment_status === "cancelled") {
      return jsonResponse({ error: `Booking is already ${booking.payment_status}` }, 409);
    }

    const stripe = getStripe();
    const setupIntent = await stripe.setupIntents.create({
      customer: booking.stripe_customer_id,
      payment_method_types: ["card"],
      usage: "off_session",
    });

    log("Update-card SetupIntent created", { setupIntentId: setupIntent.id, bookingId: booking.id });

    return jsonResponse({
      clientSecret: setupIntent.client_secret,
      setupIntentId: setupIntent.id,
      first_name: booking.first_name,
      preferred_date: booking.preferred_date,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log("ERROR", { message });
    sendDiagnosticEmail({
      stage: "update-card-init",
      severity: "error",
      message,
      context: { stack: err instanceof Error ? err.stack : null },
    }).catch(() => {});
    return jsonResponse({ error: message }, 500);
  }
});
