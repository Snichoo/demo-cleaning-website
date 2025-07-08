import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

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

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    logStep("Stripe key verified");

    const requestBody = await req.json();
    const { bookingData, paymentMethodId } = requestBody;
    
    if (!bookingData) {
      throw new Error("Booking data is required");
    }

    if (!paymentMethodId) {
      throw new Error("Payment method is required");
    }

    logStep("Received booking data", { totalCents: bookingData.total_cents, email: bookingData.email });

    // Initialize Stripe
    const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" });

    // Check if customer exists
    const customers = await stripe.customers.list({ 
      email: bookingData.email, 
      limit: 1 
    });
    
    let customerId;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
      logStep("Found existing customer", { customerId });
    } else {
      // Create new customer
      const customer = await stripe.customers.create({
        email: bookingData.email,
        name: `${bookingData.first_name} ${bookingData.last_name}`,
      });
      customerId = customer.id;
      logStep("Created new customer", { customerId });
    }

    // Attach payment method to customer
    await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId,
    });
    logStep("Payment method attached to customer");

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: bookingData.total_cents,
      currency: "aud",
      customer: customerId,
      payment_method: paymentMethodId,
      confirmation_method: "manual",
      confirm: true,
      return_url: `${req.headers.get("origin")}/payment-success`,
      metadata: {
        payment_type: 'one_time'
      }
    });

    logStep("Payment intent created", { paymentIntentId: paymentIntent.id, status: paymentIntent.status });

    // Create booking record
    const { data: booking, error: bookingError } = await supabaseClient
      .from("bookings")
      .insert({
        ...bookingData,
        stripe_customer_id: customerId,
        payment_type: 'one_time',
        payment_status: paymentIntent.status === "succeeded" ? "paid" : "pending"
      })
      .select()
      .single();

    if (bookingError) {
      logStep("ERROR creating booking", { error: bookingError });
      throw new Error(`Failed to create booking: ${bookingError.message}`);
    }

    logStep("Booking created", { bookingId: booking.id });

    return new Response(JSON.stringify({
      clientSecret: paymentIntent.client_secret,
      booking_id: booking.id,
      status: paymentIntent.status
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in create-payment", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});