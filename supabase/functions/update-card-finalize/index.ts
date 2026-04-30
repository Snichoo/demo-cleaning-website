// After the customer confirms the update-card SetupIntent, this endpoint:
//   1. Verifies the SetupIntent succeeded for this booking's customer.
//   2. Updates the customer's default PM in Stripe.
//   3. Updates the booking row's stripe_payment_method_id.
//   4. If the booking is in `hold_failed`, retries the hold immediately
//      (with a fresh idempotency key) and flips status accordingly.
//   5. If the booking is in any earlier state, just resets to `card_saved`
//      so the next place-holds run picks it up.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { getStripe } from "../_shared/stripe.ts";
import { getServiceClient } from "../_shared/supabase.ts";
import { sendDiagnosticEmail } from "../_shared/emails.ts";

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[UPDATE-CARD-FINALIZE] ${step}${d}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { booking_id, setup_intent_id } = await req.json();
    if (!booking_id || !setup_intent_id) {
      return jsonResponse({ error: "booking_id and setup_intent_id are required" }, 400);
    }

    const supabase = getServiceClient();
    const { data: booking, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", booking_id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!booking) return jsonResponse({ error: "Booking not found" }, 404);

    const stripe = getStripe();
    const setupIntent = await stripe.setupIntents.retrieve(setup_intent_id);
    if (setupIntent.status !== "succeeded") {
      return jsonResponse({ error: `SetupIntent not confirmed (${setupIntent.status})` }, 400);
    }
    if (setupIntent.customer !== booking.stripe_customer_id) {
      return jsonResponse({ error: "SetupIntent customer mismatch" }, 403);
    }

    const paymentMethodId =
      typeof setupIntent.payment_method === "string"
        ? setupIntent.payment_method
        : setupIntent.payment_method?.id;
    if (!paymentMethodId) throw new Error("SetupIntent has no payment method");

    await stripe.customers.update(booking.stripe_customer_id, {
      invoice_settings: { default_payment_method: paymentMethodId },
    });

    let newStatus = booking.payment_status;
    let newPiId: string | null = booking.stripe_payment_intent_id ?? null;
    let lastError: string | null = booking.last_payment_error ?? null;
    let holdPlacedAt: string | null = booking.hold_placed_at ?? null;

    if (booking.payment_status === "hold_failed") {
      // Retry the hold right now with a fresh idempotency key.
      try {
        const pi = await stripe.paymentIntents.create(
          {
            amount: booking.total_cents,
            currency: "aud",
            customer: booking.stripe_customer_id,
            payment_method: paymentMethodId,
            off_session: true,
            confirm: true,
            capture_method: "manual",
            description: `TidyStar booking ${booking.id} (card retry)`,
            metadata: {
              booking_id: booking.id,
              service_date: booking.preferred_date ?? "",
              retry: "true",
            },
          },
          { idempotencyKey: `place-hold-retry:${booking.id}:${setup_intent_id}` },
        );
        if (pi.status === "requires_capture") {
          newStatus = "hold_placed";
          newPiId = pi.id;
          lastError = null;
          holdPlacedAt = new Date().toISOString();
          log("Retry hold succeeded", { bookingId: booking.id, paymentIntentId: pi.id });
        } else {
          throw new Error(`PI in unexpected state: ${pi.status}`);
        }
      } catch (e: any) {
        const msg = (e as Error).message;
        const stripeCode = e?.code ?? e?.decline_code ?? e?.type ?? null;
        log("Retry hold failed", { bookingId: booking.id, error: msg, stripeCode });
        sendDiagnosticEmail({
          stage: "update-card-finalize.retry-hold-failed",
          severity: "warning",
          message: msg,
          booking_id: booking.id,
          email: booking.email ?? null,
          error_code: stripeCode,
          context: {
            service_date: booking.preferred_date,
            total_cents: booking.total_cents,
          },
        }).catch(() => {});
        lastError = msg;
      }
    } else if (
      booking.payment_status === "card_saved" ||
      booking.payment_status === "pending_card_save"
    ) {
      newStatus = "card_saved";
      lastError = null;
    }
    // hold_placed / captured / cancelled: leave status alone, just rotate the PM.

    const { error: updateError } = await supabase
      .from("bookings")
      .update({
        stripe_payment_method_id: paymentMethodId,
        payment_status: newStatus,
        stripe_payment_intent_id: newPiId,
        hold_placed_at: holdPlacedAt,
        last_payment_error: lastError,
        updated_at: new Date().toISOString(),
      })
      .eq("id", booking.id);
    if (updateError) throw new Error(updateError.message);

    return jsonResponse({ booking_id: booking.id, status: newStatus, last_error: lastError });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log("ERROR", { message });
    sendDiagnosticEmail({
      stage: "update-card-finalize",
      severity: "error",
      message,
      context: { stack: err instanceof Error ? err.stack : null },
    }).catch(() => {});
    return jsonResponse({ error: message }, 500);
  }
});
