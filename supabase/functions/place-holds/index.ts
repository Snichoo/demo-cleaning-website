// Daily cron: for every booking whose service is ~48h away and is still in
// `card_saved` state, create an off-session manual-capture PaymentIntent to
// reserve the funds. On decline, mark `hold_failed` and email the customer.
//
// Trigger: pg_cron HTTP POST. Idempotent — re-runs skip rows already advanced.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { getStripe, sydneyDateOffset } from "../_shared/stripe.ts";
import { getServiceClient } from "../_shared/supabase.ts";
import { sendCardFailureEmail, sendInternalAlert, sendDiagnosticEmail } from "../_shared/emails.ts";

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[PLACE-HOLDS] ${step}${d}`);
};

// Cancel a PaymentIntent that is stuck in a non-actionable state (requires_action,
// requires_payment_method, requires_confirmation). Off-session attempts that
// trigger a 3DS challenge or are declined leave a PI behind; without this it
// would sit in Stripe as "Incomplete" forever, polluting the dashboard.
// Swallows errors — cleanup must never block the failure-handling path.
async function safeCancelOrphan(stripe: ReturnType<typeof getStripe>, paymentIntentId: string) {
  try {
    const pi = await stripe.paymentIntents.retrieve(paymentIntentId);
    const cancellable = ["requires_action", "requires_payment_method", "requires_confirmation"];
    if (!cancellable.includes(pi.status)) {
      log("Orphan cleanup skipped (not in cancellable state)", { paymentIntentId, status: pi.status });
      return;
    }
    await stripe.paymentIntents.cancel(paymentIntentId);
    log("Orphan PaymentIntent cancelled", { paymentIntentId, priorStatus: pi.status });
  } catch (e) {
    log("Failed to cancel orphan PaymentIntent (non-fatal)", {
      paymentIntentId,
      error: (e as Error).message,
    });
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabase = getServiceClient();
    const stripe = getStripe();

    // Service date == today + 2 days, computed in Australia/Sydney (so the
    // hold lands 48h before the service in the customer's local time).
    const targetDate = sydneyDateOffset(2);
    log("Scanning for service date", { targetDate, tz: "Australia/Sydney" });

    const { data: bookings, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("payment_status", "card_saved")
      .eq("preferred_date", targetDate);
    if (error) throw new Error(error.message);

    log("Found bookings", { count: bookings?.length ?? 0 });

    const results: Array<{ id: string; status: string; error?: string }> = [];
    for (const b of bookings ?? []) {
      try {
        if (!b.stripe_customer_id || !b.stripe_payment_method_id) {
          throw new Error("Missing customer or payment_method on booking");
        }

        // Idempotency key: scoped to (booking_id, target_date) so a re-run on
        // the same day reuses the same PI. If a future re-attempt is needed
        // (e.g. after a card update), we'd use a different key.
        const pi = await stripe.paymentIntents.create(
          {
            amount: b.total_cents,
            currency: "aud",
            customer: b.stripe_customer_id,
            payment_method: b.stripe_payment_method_id,
            off_session: true,
            confirm: true,
            capture_method: "manual",
            description: `TidyStar booking ${b.id}`,
            metadata: {
              booking_id: b.id,
              service_date: b.preferred_date ?? "",
            },
          },
          { idempotencyKey: `place-hold:${b.id}:${targetDate}` },
        );

        if (pi.status === "requires_capture") {
          await supabase
            .from("bookings")
            .update({
              payment_status: "hold_placed",
              stripe_payment_intent_id: pi.id,
              hold_placed_at: new Date().toISOString(),
              last_payment_error: null,
            })
            .eq("id", b.id);
          results.push({ id: b.id, status: "hold_placed" });
          log("Hold placed", { bookingId: b.id, paymentIntentId: pi.id });
        } else {
          // requires_action (3DS challenge) / requires_payment_method / processing —
          // cancel the orphan PI before failing so it doesn't sit in Stripe as
          // "Incomplete" forever. The customer will retry via the card-recovery
          // flow, which uses a different idempotency key.
          await safeCancelOrphan(stripe, pi.id);
          throw new Error(`PaymentIntent in unexpected state: ${pi.status}`);
        }
      } catch (err: any) {
        const message = err instanceof Error ? err.message : String(err);
        const stripeCode = err?.code ?? err?.decline_code ?? err?.type ?? null;
        // If Stripe threw with an attached PI (typical for off-session card
        // declines: status ends up requires_payment_method), cancel that too.
        const errPaymentIntentId =
          err?.payment_intent?.id ??
          (typeof err?.payment_intent === "string" ? err.payment_intent : null) ??
          err?.raw?.payment_intent?.id ??
          null;
        if (errPaymentIntentId) {
          await safeCancelOrphan(stripe, errPaymentIntentId);
        }
        log("Hold failed", { bookingId: b.id, error: message, stripeCode });
        await supabase
          .from("bookings")
          .update({
            payment_status: "hold_failed",
            last_payment_error: message,
            card_recovery_email_sent_at: new Date().toISOString(),
          })
          .eq("id", b.id);
        try {
          await sendCardFailureEmail(b);
        } catch (e) {
          log("Recovery email failed", { error: (e as Error).message });
        }
        // Per-booking diagnostic so the admin sees decline codes per row.
        sendDiagnosticEmail({
          stage: "place-holds.hold-failed",
          severity: "warning",
          message,
          booking_id: b.id,
          email: b.email ?? null,
          error_code: stripeCode,
          context: {
            service_date: b.preferred_date,
            total_cents: b.total_cents,
            customer: b.stripe_customer_id,
            payment_method: b.stripe_payment_method_id,
          },
        }).catch(() => {});
        results.push({ id: b.id, status: "hold_failed", error: message });
      }
    }

    if (results.some((r) => r.status === "hold_failed")) {
      const failed = results.filter((r) => r.status === "hold_failed");
      await sendInternalAlert(
        `place-holds: ${failed.length} declined`,
        JSON.stringify(failed, null, 2),
      ).catch(() => {});
    }

    return jsonResponse({ scanned_date: targetDate, results });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    log("FATAL", { message });
    sendDiagnosticEmail({
      stage: "place-holds.fatal",
      severity: "error",
      message,
      context: { stack: err instanceof Error ? err.stack : null },
    }).catch(() => {});
    return jsonResponse({ error: message }, 500);
  }
});
