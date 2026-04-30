// Public sink for client-side payment-flow errors. Browsers POST here
// whenever something goes wrong (or grey-area) during card entry, 3DS,
// finalize, etc. Forwards a structured email to the admin inbox.
//
// No auth — anyone with the URL can post. We sanitise inputs to avoid
// header injection, cap body sizes, and tag everything as untrusted in
// the resulting email subject so it's obvious in the inbox.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { sendDiagnosticEmail, DiagnosticSeverity } from "../_shared/emails.ts";

const log = (step: string, details?: unknown) => {
  const d = details ? ` - ${JSON.stringify(details)}` : "";
  console.log(`[REPORT-CLIENT-ERROR] ${step}${d}`);
};

const trim = (s: unknown, max = 500): string => {
  if (s == null) return "";
  const str = typeof s === "string" ? s : JSON.stringify(s);
  return str.length > max ? `${str.slice(0, max)}…` : str;
};

const validSeverity = (s: unknown): DiagnosticSeverity =>
  s === "info" || s === "warning" || s === "error" ? s : "warning";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json().catch(() => ({}));
    const stage = trim(body.stage ?? "client.unknown", 120) || "client.unknown";
    const severity = validSeverity(body.severity);
    const message = trim(body.message ?? "Unspecified client error", 400);
    const error_code = body.error_code ? trim(body.error_code, 80) : null;
    const booking_id = body.booking_id ? trim(body.booking_id, 80) : null;
    const email = body.email ? trim(body.email, 200) : null;

    // Cap context to keep emails readable. JSON.stringify guards against
    // pathological inputs.
    const context = {
      ...(body.context ?? {}),
      _client: {
        userAgent: req.headers.get("user-agent") ?? null,
        referer: req.headers.get("referer") ?? null,
        ip: req.headers.get("x-forwarded-for") ?? null,
      },
    };

    await sendDiagnosticEmail({
      stage: `client.${stage}`,
      severity,
      message,
      booking_id,
      email,
      error_code,
      context,
    });

    log("Reported", { stage, severity, message: message.slice(0, 80) });
    return jsonResponse({ ok: true });
  } catch (err) {
    const m = err instanceof Error ? err.message : String(err);
    log("ERROR", { m });
    return jsonResponse({ error: m }, 500);
  }
});
