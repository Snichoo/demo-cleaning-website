// Stripe webhook handler.
//
// We use uncaptured manual-capture PaymentIntents as our "hold" mechanism.
// If someone cancels one of those PIs in the Stripe Dashboard the funds are
// released — we mirror that into the booking row so the capture cron skips it.
//
// That's the only event we care about. Everything else is acknowledged and
// ignored.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { sendDiagnosticEmail } from "../_shared/emails.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[STRIPE-WEBHOOK] ${step}${d}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");

    const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" });
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } },
    );

    const body = await req.text();
    const signature = req.headers.get("stripe-signature");
    if (!signature) throw new Error("No Stripe signature found");

    const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
    if (!webhookSecret) throw new Error("STRIPE_WEBHOOK_SECRET is not set");

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      log("Signature verification failed", { error: message });
      sendDiagnosticEmail({
        stage: "stripe-webhook.signature-failed",
        severity: "error",
        message,
      }).catch(() => {});
      return new Response(JSON.stringify({ error: `Signature verification failed: ${message}` }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    log("Event received", { type: event.type, id: event.id });

    if (event.type === "payment_intent.canceled") {
      const pi = event.data.object as Stripe.PaymentIntent;
      log("PaymentIntent canceled", {
        paymentIntentId: pi.id,
        cancellationReason: pi.cancellation_reason,
      });

      const { data: bookings, error: lookupError } = await supabase
        .from("bookings")
        .select("id, payment_status")
        .eq("stripe_payment_intent_id", pi.id)
        .limit(1);

      if (lookupError) {
        log("Error finding booking for canceled PI", { error: lookupError.message });
      } else if (bookings && bookings.length > 0) {
        const booking = bookings[0];
        if (booking.payment_status === "captured") {
          log("Skipping cancel update — booking already captured", { bookingId: booking.id });
        } else if (booking.payment_status === "cancelled") {
          log("Booking already cancelled", { bookingId: booking.id });
        } else {
          const { error: updateError } = await supabase
            .from("bookings")
            .update({
              payment_status: "cancelled",
              cancelled_at: new Date().toISOString(),
              last_payment_error: pi.cancellation_reason || "Cancelled via Stripe Dashboard",
              updated_at: new Date().toISOString(),
            })
            .eq("id", booking.id);
          if (updateError) {
            log("Error updating booking to cancelled", { error: updateError.message });
          } else {
            log("Booking marked cancelled", { bookingId: booking.id });
          }
        }
      } else {
        log("No booking matched canceled PaymentIntent", { paymentIntentId: pi.id });
        sendDiagnosticEmail({
          stage: "stripe-webhook.payment_intent.canceled.no-match",
          severity: "warning",
          message: "PaymentIntent cancelled in Stripe but no booking row matched",
          context: { payment_intent: pi.id, cancellation_reason: pi.cancellation_reason },
        }).catch(() => {});
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    log("ERROR", { message });
    sendDiagnosticEmail({
      stage: "stripe-webhook.fatal",
      severity: "error",
      message,
      context: { stack: error instanceof Error ? error.stack : null },
    }).catch(() => {});
    return new Response(JSON.stringify({ error: message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
