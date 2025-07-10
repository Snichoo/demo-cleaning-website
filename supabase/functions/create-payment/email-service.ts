// Email service for sending confirmation emails

import { formatExtrasForEmail, calculatePricingBreakdown } from "./email-utils.ts";
import { generateEmailTemplate } from "./email-template.ts";

export const sendConfirmationEmail = async (booking: any) => {
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  if (!resendApiKey) {
    throw new Error("RESEND_API_KEY is not set");
  }

  console.log('[EMAIL-SERVICE] Full booking object:', JSON.stringify(booking, null, 2));
  console.log('[EMAIL-SERVICE] Booking extras type:', typeof booking.extras);
  console.log('[EMAIL-SERVICE] Booking extras is array:', Array.isArray(booking.extras));
  console.log('[EMAIL-SERVICE] Processing booking extras:', JSON.stringify(booking.extras, null, 2));

  // Format extras list with pricing and calculate total
  const { html: extrasList, totalCents: extrasSubtotalCents } = formatExtrasForEmail(booking.extras || []);

  // Calculate pricing breakdown
  const pricing = calculatePricingBreakdown(booking, extrasSubtotalCents);

  console.log('[EMAIL-SERVICE] Calculated pricing:', pricing);

  // Generate email template
  const emailTemplate = generateEmailTemplate(booking, extrasList, pricing);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${resendApiKey}`
    },
    body: JSON.stringify({
      from: "TidyStar Cleaning <contact@tidystarcleaning.com.au>",
      to: [booking.email, "sam.s.nichols2@gmail.com"],
      subject: "Your TidyStar Cleaning Booking Confirmation",
      html: emailTemplate
    })
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`Resend API error: ${response.status} - ${errorData}`);
  }

  return await response.json();
};