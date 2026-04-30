// Daily cron: for every booking whose service was yesterday and is still in
// `hold_placed` state, capture the manual-capture PaymentIntent.
//
// Trigger: pg_cron HTTP POST. Idempotent.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { getStripe, sydneyDateOffset } from "../_shared/stripe.ts";
import { getServiceClient } from "../_shared/supabase.ts";
import { sendInternalAlert, sendDiagnosticEmail } from "../_shared/emails.ts";

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[CAPTURE-PAYMENTS] ${step}${d}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabase = getServiceClient();
    const stripe = getStripe();

    // Service date == yesterday, computed in Australia/Sydney (so we capture
    // 1 day after the service in the customer's local time).
    const targetDate = sydneyDateOffset(-1);
    log("Scanning for service date", { targetDate, tz: "Australia/Sydney" });

    const { data: bookings, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("payment_status", "hold_placed")
      .eq("preferred_date", targetDate);
    if (error) throw new Error(error.message);

    log("Found bookings", { count: bookings?.length ?? 0 });

    const results: Array<{ id: string; status: string; error?: string }> = [];
    for (const b of bookings ?? []) {
      try {
        if (!b.stripe_payment_intent_id) {
          throw new Error("Missing stripe_payment_intent_id on booking");
        }
        const pi = await stripe.paymentIntents.capture(
          b.stripe_payment_intent_id,
          undefined,
          { idempotencyKey: `capture:${b.id}:${b.stripe_payment_intent_id}` },
        );
        if (pi.status !== "succeeded") {
          throw new Error(`Capture returned status ${pi.status}`);
        }
        await supabase
          .from("bookings")
          .update({
            payment_status: "captured",
            captured_at: new Date().toISOString(),
            last_payment_error: null,
          })
          .eq("id", b.id);
        results.push({ id: b.id, status: "captured" });
        log("Captured", { bookingId: b.id, paymentIntentId: pi.id });
      } catch (err: any) {
        const message = err instanceof Error ? err.message : String(err);
        const stripeCode = err?.code ?? err?.type ?? null;
        log("Capture failed", { bookingId: b.id, error: message, stripeCode });
        await supabase
          .from("bookings")
          .update({
            payment_status: "capture_failed",
            last_payment_error: message,
          })
          .eq("id", b.id);
        sendDiagnosticEmail({
          stage: "capture-payments.capture-failed",
          severity: "error",
          message,
          booking_id: b.id,
          email: b.email ?? null,
          error_code: stripeCode,
          context: {
            service_date: b.preferred_date,
            total_cents: b.total_cents,
            payment_intent: b.stripe_payment_intent_id,
          },
        }).catch(() => {});
        results.push({ id: b.id, status: "capture_failed", error: message });
      }
    }

    if (results.some((r) => r.status === "capture_failed")) {
      const failed = results.filter((r) => r.status === "capture_failed");
      await sendInternalAlert(
        `capture-payments: ${failed.length} failed`,
        JSON.stringify(failed, null, 2),
      ).catch(() => {});
    }

    return jsonResponse({ scanned_date: targetDate, results });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log("FATAL", { message });
    sendDiagnosticEmail({
      stage: "capture-payments.fatal",
      severity: "error",
      message,
      context: { stack: err instanceof Error ? err.stack : null },
    }).catch(() => {});
    return jsonResponse({ error: message }, 500);
  }
});
