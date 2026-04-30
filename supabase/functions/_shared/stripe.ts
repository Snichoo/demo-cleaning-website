import Stripe from "https://esm.sh/stripe@14.21.0";

export const getStripe = (): Stripe => {
  const key = Deno.env.get("STRIPE_SECRET_KEY");
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(key, { apiVersion: "2023-10-16" });
};

export const findOrCreateCustomer = async (
  stripe: Stripe,
  email: string,
  name?: string,
): Promise<string> => {
  const existing = await stripe.customers.list({ email, limit: 1 });
  if (existing.data.length > 0) return existing.data[0].id;
  const created = await stripe.customers.create({ email, name });
  return created.id;
};

// Returns the current date in the Australia/Sydney timezone as YYYY-MM-DD.
// Uses en-CA which formats as 2026-04-28 regardless of locale defaults.
export const sydneyToday = (): string =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Sydney" });

// Returns the date `offsetDays` away from today in Sydney TZ as YYYY-MM-DD.
// Positive = future, negative = past. Avoids any UTC-vs-AEST drift around
// midnight Sydney time.
export const sydneyDateOffset = (offsetDays: number): string => {
  const todayStr = sydneyToday();
  const [y, m, d] = todayStr.split("-").map(Number);
  // Build a UTC-anchored Date for arithmetic, then re-format. Because we
  // started from a Sydney-local date and only add whole days, DST shifts
  // don't change the date label.
  const utc = new Date(Date.UTC(y, m - 1, d));
  utc.setUTCDate(utc.getUTCDate() + offsetDays);
  return utc.toISOString().slice(0, 10);
};
