// Lightweight transactional emails for the hold/capture flow.
// Heavier confirmation/receipt templates live under create-payment/.

const FROM = "TidyStar Cleaning <contact@tidystarcleaning.com.au>";
const ADMIN = "sam.s.nichols2@gmail.com";

const sendResend = async (payload: Record<string, unknown>) => {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) {
    console.log("[EMAILS] RESEND_API_KEY not set, skipping send");
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const t = await res.text();
    console.log("[EMAILS] Resend error", res.status, t);
  }
};

const formatAud = (cents: number) => `$${(cents / 100).toFixed(2)} AUD`;

export const sendCardFailureEmail = async (booking: {
  id: string;
  email: string;
  first_name: string;
  preferred_date?: string;
  total_cents: number;
}) => {
  const siteUrl = Deno.env.get("SITE_URL") ?? "https://tidystarcleaning.com.au";
  const updateUrl = `${siteUrl.replace(/\/$/, "")}/booking/update-card?booking=${booking.id}`;
  const html = `
    <p>Hi ${booking.first_name},</p>
    <p>We tried to place a temporary hold on your card for your upcoming
    TidyStar cleaning${booking.preferred_date ? ` on <b>${booking.preferred_date}</b>` : ""}
    (${formatAud(booking.total_cents)}), but the bank declined the request.</p>
    <p>To keep your booking, please update your payment method within the next
    24 hours:</p>
    <p><a href="${updateUrl}" style="background:#0a66c2;color:#fff;padding:10px 18px;
    border-radius:6px;text-decoration:none;">Update payment method</a></p>
    <p>If we don't hear from you, the booking will be automatically cancelled.</p>
    <p>— TidyStar Cleaning</p>
  `;
  await sendResend({
    from: FROM,
    to: [booking.email, ADMIN],
    subject: "Action needed: please update your payment method",
    html,
  });
};

export const sendInternalAlert = async (subject: string, body: string) => {
  await sendResend({
    from: FROM,
    to: [ADMIN],
    subject: `[TidyStar] ${subject}`,
    html: `<pre>${body}</pre>`,
  });
};

// Generic diagnostic emitter used everywhere — frontend reporter, backend
// catch blocks, edge-case branches. Captures stage + arbitrary structured
// context so the admin inbox becomes the audit trail.
//
// `severity`: 'info' = grey-area (user-cancelled, 3DS abandoned, validation
//             errors, retried decline) — visibility only.
//             'warning' = unexpected but recoverable (card declined, hold
//             failed). Customer is usually emailed too.
//             'error' = something genuinely broken (function crash, schema
//             mismatch, signature failure).
export type DiagnosticSeverity = "info" | "warning" | "error";

export const sendDiagnosticEmail = async (params: {
  stage: string;
  severity: DiagnosticSeverity;
  message: string;
  booking_id?: string | null;
  email?: string | null;
  error_code?: string | null;
  context?: unknown;
}) => {
  const tag = params.severity === "error" ? "❌"
    : params.severity === "warning" ? "⚠️"
    : "ℹ️";
  const safeContext = (() => {
    try {
      return JSON.stringify(params.context ?? {}, null, 2);
    } catch {
      return String(params.context);
    }
  })();
  const html = `
    <h2>${tag} ${params.stage}</h2>
    <p><b>Severity:</b> ${params.severity}</p>
    <p><b>Message:</b> ${escapeHtml(params.message)}</p>
    ${params.error_code ? `<p><b>Code:</b> <code>${escapeHtml(params.error_code)}</code></p>` : ""}
    ${params.booking_id ? `<p><b>Booking:</b> <code>${escapeHtml(params.booking_id)}</code></p>` : ""}
    ${params.email ? `<p><b>Customer:</b> ${escapeHtml(params.email)}</p>` : ""}
    <p><b>Time:</b> ${new Date().toISOString()}</p>
    <hr/>
    <pre style="background:#f5f5f5;padding:12px;border-radius:6px;font-size:12px;white-space:pre-wrap;">${escapeHtml(safeContext)}</pre>
  `;
  await sendResend({
    from: FROM,
    to: [ADMIN],
    subject: `[TidyStar ${params.severity.toUpperCase()}] ${params.stage} — ${params.message.slice(0, 80)}`,
    html,
  });
};

const escapeHtml = (s: string) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
