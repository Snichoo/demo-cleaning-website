import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { StripeService } from "./stripe-service.ts";
import { BookingService, type BookingData } from "./booking-service.ts";
import { sendConfirmationEmail } from "./email-service.ts";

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

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      logStep("ERROR: STRIPE_SECRET_KEY not found in environment");
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    logStep("Stripe key verified");

    const requestBody = await req.json();
    const { bookingData, paymentMethodId } = requestBody;
    
    if (!bookingData) {
      logStep("ERROR: No booking data provided");
      throw new Error("Booking data is required");
    }

    if (!paymentMethodId) {
      logStep("ERROR: No payment method ID provided");
      throw new Error("Payment method is required");
    }

    logStep("Received booking data", { 
      totalCents: bookingData.total_cents, 
      email: bookingData.email,
      serviceType: bookingData.service_type,
      extras: bookingData.extras
    });

    // Initialize services
    const stripeService = new StripeService(stripeKey);
    const bookingService = new BookingService();

    // Find or create Stripe customer
    const customerId = await stripeService.findOrCreateCustomer(
      bookingData.email,
      bookingData.first_name,
      bookingData.last_name
    );

    // Attach payment method to customer for future use
    await stripeService.attachPaymentMethod(paymentMethodId, customerId);

    // For delayed payments, we don't create a payment intent immediately
    // Instead, we save the payment method for future authorization
    logStep("Payment method attached, saving booking for delayed payment");

    // Create booking record with payment method saved status
    const booking = await bookingService.createBooking(
      {
        ...bookingData,
        stripe_customer_id: customerId,
        stripe_payment_method_id: paymentMethodId,
        payment_status: 'payment_method_saved'
      } as BookingData,
      customerId,
      "payment_method_saved"
    );

    // Send booking confirmation email (not payment confirmation)
    try {
      await sendConfirmationEmail(booking);
      logStep("Booking confirmation email sent successfully");
    } catch (emailError) {
      logStep("Failed to send confirmation email", { error: emailError.message });
      // Don't fail the booking if email fails
    }

    return new Response(JSON.stringify({
      success: true,
      booking_id: booking.id,
      message: "Booking created successfully. We'll place a hold on your card 2 days before the service date and charge after completion.",
      status: "payment_method_saved"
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
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});