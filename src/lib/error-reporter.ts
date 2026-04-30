// Client-side payment-flow error reporter. Posts structured details to the
// `report-client-error` edge function which emails the admin inbox.
//
// Designed to never throw — errors during reporting are swallowed and
// console-logged. Failing to report must NEVER block the user.

import { supabase } from "@/integrations/supabase/client";

export type Severity = "info" | "warning" | "error";

export type ReportInput = {
  stage: string;             // e.g. "BookingQuote.confirmSetup"
  severity?: Severity;       // default 'warning'
  message: string;           // human-readable summary
  error_code?: string | null;// e.g. Stripe code
  booking_id?: string | null;
  email?: string | null;
  context?: Record<string, unknown>;
};

const safeBrowserContext = () => {
  try {
    return {
      url: typeof window !== "undefined" ? window.location.href : null,
      pathname: typeof window !== "undefined" ? window.location.pathname : null,
      // Don't ship the full search string — Stripe redirect params can be
      // long and we already capture the relevant ones in `context`.
      ts: new Date().toISOString(),
      lang: typeof navigator !== "undefined" ? navigator.language : null,
      online: typeof navigator !== "undefined" ? navigator.onLine : null,
    };
  } catch {
    return {};
  }
};

export const reportClientError = async (input: ReportInput): Promise<void> => {
  try {
    const payload = {
      stage: input.stage,
      severity: input.severity ?? "warning",
      message: input.message?.slice(0, 400) ?? "Unspecified",
      error_code: input.error_code ?? null,
      booking_id: input.booking_id ?? null,
      email: input.email ?? null,
      context: { ...(input.context ?? {}), _browser: safeBrowserContext() },
    };
    // Best-effort: don't block on this and don't surface failures.
    await supabase.functions.invoke("report-client-error", { body: payload });
  } catch (e) {
    console.warn("[error-reporter] failed to report:", e);
  }
};

// Convenience wrapper: extracts a sensible message + code from a Stripe
// PaymentIntent / SetupIntent / Elements error object.
export const reportStripeError = (
  stage: string,
  err: any,
  extra: Omit<ReportInput, "stage" | "message" | "error_code"> = {},
) =>
  reportClientError({
    stage,
    message: err?.message ?? String(err ?? "unknown stripe error"),
    error_code: err?.code ?? err?.decline_code ?? err?.type ?? null,
    severity: extra.severity ?? "warning",
    booking_id: extra.booking_id ?? null,
    email: extra.email ?? null,
    context: {
      ...(extra.context ?? {}),
      stripe_error: {
        type: err?.type ?? null,
        code: err?.code ?? null,
        decline_code: err?.decline_code ?? null,
        param: err?.param ?? null,
        payment_method_type: err?.payment_method?.type ?? null,
      },
    },
  });
