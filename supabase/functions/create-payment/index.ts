// Finalize a booking after the client has confirmed its SetupIntent.
// The booking row is already in the DB (created by `create-setup-intent`) in
// `pending_card_save` state. This endpoint:
//   1. Loads the row by booking_id.
//   2. Retrieves the SetupIntent and asserts it succeeded.
//   3. Sets the saved card as the customer's default PM.
//   4. Flips the row to `card_saved` and stores the payment_method_id.
//   5. Sends the customer confirmation email.
//
// Idempotent — if called twice (e.g. once by the synchronous client path and
// once by the 3DS-return handler on /booking-success), the second call is a
// no-op that returns success.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { getStripe } from "../_shared/stripe.ts";
import { getServiceClient } from "../_shared/supabase.ts";
import { sendConfirmationEmail } from "./email-service.ts";
import { sendDiagnosticEmail } from "../_shared/emails.ts";

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[CREATE-PAYMENT] ${step}${d}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { booking_id } = await req.json();
    if (!booking_id) throw new Error("booking_id is required");

    const supabase = getServiceClient();
    const { data: booking, error: lookupError } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", booking_id)
      .maybeSingle();
    if (lookupError) throw new Error(lookupError.message);
    if (!booking) throw new Error(`Booking not found: ${booking_id}`);

    log("Finalizing booking", { bookingId: booking.id, status: booking.payment_status });

    if (booking.payment_status === "card_saved" || booking.payment_status === "hold_placed" ||
        booking.payment_status === "captured") {
      return jsonResponse({ booking_id: booking.id, status: booking.payment_status, idempotent: true });
    }
    if (booking.payment_status !== "pending_card_save") {
      throw new Error(`Booking in unexpected status: ${booking.payment_status}`);
    }
    if (!booking.stripe_setup_intent_id) {
      throw new Error("Booking has no associated SetupIntent");
    }

    const stripe = getStripe();
    const setupIntent = await stripe.setupIntents.retrieve(booking.stripe_setup_intent_id);
    if (setupIntent.status !== "succeeded") {
      throw new Error(`SetupIntent not confirmed (status: ${setupIntent.status})`);
    }

    const paymentMethodId =
      typeof setupIntent.payment_method === "string"
        ? setupIntent.payment_method
        : setupIntent.payment_method?.id;
    if (!paymentMethodId) throw new Error("SetupIntent has no payment method");

    if (booking.stripe_customer_id) {
      await stripe.customers.update(booking.stripe_customer_id, {
        invoice_settings: { default_payment_method: paymentMethodId },
      });
    }

    const { data: updated, error: updateError } = await supabase
      .from("bookings")
      .update({
        stripe_payment_method_id: paymentMethodId,
        payment_status: "card_saved",
        updated_at: new Date().toISOString(),
      })
      .eq("id", booking.id)
      .eq("payment_status", "pending_card_save") // guard against races
      .select()
      .maybeSingle();
    if (updateError) throw new Error(updateError.message);

    // If the row had already advanced (concurrent finalize), treat as success.
    const finalRow = updated ?? booking;
    log("Booking finalized", { bookingId: finalRow.id });

    try {
      await sendConfirmationEmail(finalRow);
    } catch (e) {
      const m = (e as Error).message;
      log("Confirmation email failed (non-fatal)", { error: m });
      sendDiagnosticEmail({
        stage: "create-payment.confirmation-email",
        severity: "warning",
        message: `Confirmation email failed: ${m}`,
        booking_id: finalRow.id,
        email: finalRow.email ?? null,
      }).catch(() => {});
    }

    return jsonResponse({ booking_id: finalRow.id, status: "card_saved" });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log("ERROR", { message });
    sendDiagnosticEmail({
      stage: "create-payment",
      severity: "error",
      message,
      context: { stack: err instanceof Error ? err.stack : null },
    }).catch(() => {});
    return jsonResponse({ error: message }, 500);
  }
});
