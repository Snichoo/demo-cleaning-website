import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-SUBSCRIPTION] ${step}${detailsStr}`);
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

    logStep("Received booking data", { 
      totalCents: bookingData.total_cents, 
      email: bookingData.email,
      frequency: bookingData.frequency 
    });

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

    // Determine billing interval based on frequency
    let interval: 'week' | 'month' = 'month';
    let intervalCount = 1;
    
    switch (bookingData.frequency) {
      case 'Weekly':
        interval = 'week';
        intervalCount = 1;
        break;
      case 'Fortnightly':
        interval = 'week';
        intervalCount = 2;
        break;
      case 'Monthly':
        interval = 'month';
        intervalCount = 1;
        break;
      default:
        throw new Error(`Invalid frequency for subscription: ${bookingData.frequency}`);
    }

    // Create product and price for subscription
    const product = await stripe.products.create({
      name: `${bookingData.service_type} - ${bookingData.frequency}`,
      description: `Recurring cleaning service for ${bookingData.suburb}, ${bookingData.state}`
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: bookingData.total_cents,
      currency: "aud",
      recurring: {
        interval,
        interval_count: intervalCount,
      },
    });

    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: price.id }],
      default_payment_method: paymentMethodId,
      expand: ['latest_invoice.payment_intent'],
      metadata: {
        payment_type: 'subscription'
      }
    });

    logStep("Subscription created", { subscriptionId: subscription.id, status: subscription.status });

    // Create booking record
    const { data: booking, error: bookingError } = await supabaseClient
      .from("bookings")
      .insert({
        ...bookingData,
        stripe_customer_id: customerId,
        stripe_subscription_id: subscription.id,
        payment_type: 'subscription',
        payment_status: subscription.status === "active" ? "paid" : "pending"
      })
      .select()
      .single();

    if (bookingError) {
      logStep("ERROR creating booking", { error: bookingError });
      throw new Error(`Failed to create booking: ${bookingError.message}`);
    }

    logStep("Booking created", { bookingId: booking.id });

    const latestInvoice = subscription.latest_invoice as any;
    const paymentIntent = latestInvoice?.payment_intent;

    return new Response(JSON.stringify({
      clientSecret: paymentIntent?.client_secret,
      booking_id: booking.id,
      subscription_id: subscription.id,
      status: subscription.status
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in create-subscription", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});