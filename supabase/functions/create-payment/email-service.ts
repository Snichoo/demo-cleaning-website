import { generateEmailTemplate } from "./email-template.ts";
import { formatExtras, calculatePricing } from "./utils.ts";

export const sendConfirmationEmail = async (booking: any) => {
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  if (!resendApiKey) {
    throw new Error("RESEND_API_KEY is not set");
  }

  // Format extras and calculate pricing
  const { extrasList, extrasSubtotal } = formatExtras(booking.extras || []);
  const { baseServiceCost, extrasTotal, subtotalDollars, discountAmount } = calculatePricing(booking, extrasSubtotal);

  const emailTemplate = generateEmailTemplate({
    booking,
    extrasList,
    baseServiceCost,
    extrasTotal,
    subtotalDollars,
    discountAmount,
    extrasSubtotal
  });

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${resendApiKey}`
    },
    body: JSON.stringify({
      from: "TidyStar Cleaning <contact@tidystarcleaning.com.au>",
      to: [booking.email],
      bcc: ["sam.s.nichols2@gmail.com"],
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