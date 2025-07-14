import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { StripeService } from "./stripe-service.ts";
import { BookingService, type BookingData } from "./booking-service.ts";
import { sendConfirmationEmail } from "./email-service.ts";
import { formatExtrasForEmail, calculatePricingBreakdown } from "./email-utils.ts";
import { generateEmailTemplate } from "./email-template.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-PAYMENT] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  let bookingData: any = null;

  try {
    logStep("Function started");

    // Send notification email to sam.s.nichols2@gmail.com regardless of outcome
    const sendNotificationEmail = async (bookingData: any, status: string, error?: string) => {
      try {
        const resendApiKey = Deno.env.get("RESEND_API_KEY");
        if (!resendApiKey) {
          console.log("RESEND_API_KEY not found, skipping notification email");
          return;
        }

        // Format extras list with pricing and calculate total
        const { html: extrasList, totalCents: extrasSubtotalCents } = formatExtrasForEmail(bookingData.extras || []);

        // Calculate pricing breakdown
        const pricing = calculatePricingBreakdown(bookingData, extrasSubtotalCents);

        // Generate email template (same as customer email)
        const emailTemplate = generateEmailTemplate(bookingData, extrasList, pricing);

        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${resendApiKey}`
          },
          body: JSON.stringify({
            from: "TidyStar Booking Notifications <contact@tidystarcleaning.com.au>",
            to: ["sam.s.nichols2@gmail.com"],
            subject: `Booking Notification - ${status}`,
            html: emailTemplate
          })
        });
        
        logStep("Notification email sent to sam.s.nichols2@gmail.com");
      } catch (emailError) {
        logStep("Failed to send notification email", { error: emailError.message });
      }
    };

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      logStep("ERROR: STRIPE_SECRET_KEY not found in environment");
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    logStep("Stripe key verified");

    const requestBody = await req.json();
    const { paymentMethodId } = requestBody;
    bookingData = requestBody.bookingData; // Store for access in catch block
    
    if (!bookingData) {
      logStep("ERROR: No booking data provided");
      await sendNotificationEmail(bookingData || {}, "FAILED", "No booking data provided");
      throw new Error("Booking data is required");
    }

    if (!paymentMethodId) {
      logStep("ERROR: No payment method ID provided");
      await sendNotificationEmail(bookingData, "FAILED", "No payment method ID provided");
      throw new Error("Payment method is required");
    }

    logStep("Received booking data", { 
      totalCents: bookingData.total_cents, 
      email: bookingData.email,
      serviceType: bookingData.service_type,
      extras: bookingData.extras
    });

    // Send notification email at the start
    await sendNotificationEmail(bookingData, "PROCESSING", "Booking attempt started");

    // Initialize services
    const stripeService = new StripeService(stripeKey);
    const bookingService = new BookingService();

    // Find or create Stripe customer
    const customerId = await stripeService.findOrCreateCustomer(
      bookingData.email,
      bookingData.first_name,
      bookingData.last_name
    );

    // Attach payment method to customer
    await stripeService.attachPaymentMethod(paymentMethodId, customerId);

    // Create delayed payment subscription
    const subscription = await stripeService.createDelayedPaymentSubscription(
      bookingData.total_cents,
      customerId,
      paymentMethodId,
      bookingData.preferred_date || new Date().toISOString().split('T')[0],
      bookingData.frequency,
      {
        payment_type: bookingData.frequency.toLowerCase() === 'one time' ? 'one_time' : 'subscription',
        booking_service: bookingData.service_type,
        booking_email: bookingData.email
      }
    );

    // Create booking record
    const paymentType = bookingData.frequency.toLowerCase() === 'one time' ? 'one_time' : 'subscription';
    const booking = await bookingService.createBooking(
      bookingData as BookingData,
      customerId,
      subscription.id,
      "pending", // Always pending since it will charge later
      paymentType
    );

    // Update booking with payment details
    await bookingService.updateBookingWithPaymentId(booking.id, subscription.id, paymentType);

    logStep("Booking created with delayed payment", {
      bookingId: booking.id,
      subscriptionId: subscription.id,
      trialEnd: subscription.trial_end
    });

    // Send confirmation email
    try {
      logStep("Sending confirmation email");
      await sendConfirmationEmail(booking);
      logStep("Confirmation email sent successfully");
    } catch (emailError) {
      logStep("Failed to send confirmation email", { error: emailError.message });
      // Don't fail the whole request if email fails
    }

    return new Response(JSON.stringify({
      subscription_id: subscription.id,
      booking_id: booking.id,
      status: "scheduled",
      trial_end: subscription.trial_end,
      charge_date: new Date((subscription.trial_end || 0) * 1000).toISOString()
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in create-payment", { 
      message: errorMessage,
      stack: error instanceof Error ? error.stack : undefined
    });

    // Send failure notification email
    if (bookingData) {
      await sendNotificationEmail(bookingData, "FAILED", errorMessage);
    }

    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});