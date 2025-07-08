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

    const stripeKey = Deno.env.get("STRIPE_KEY");
    if (!stripeKey) throw new Error("STRIPE_KEY is not set");
    logStep("Stripe key verified");

    const requestBody = await req.json();
    const { bookingData } = requestBody;
    
    if (!bookingData) {
      throw new Error("Booking data is required");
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

    // Create booking record first
    const { data: booking, error: bookingError } = await supabaseClient
      .from("bookings")
      .insert({
        ...bookingData,
        stripe_customer_id: customerId,
        payment_type: 'subscription',
        payment_status: 'pending'
      })
      .select()
      .single();

    if (bookingError) {
      logStep("ERROR creating booking", { error: bookingError });
      throw new Error(`Failed to create booking: ${bookingError.message}`);
    }

    logStep("Booking created", { bookingId: booking.id });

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

    // Create Stripe checkout session for subscription
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [
        {
          price_data: {
            currency: "aud",
            product_data: { 
              name: `${bookingData.service_type} - ${bookingData.frequency}`,
              description: `Recurring cleaning service for ${bookingData.suburb}, ${bookingData.state}`
            },
            unit_amount: bookingData.total_cents,
            recurring: {
              interval,
              interval_count: intervalCount,
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${req.headers.get("origin")}/payment-success?booking_id=${booking.id}`,
      cancel_url: `${req.headers.get("origin")}/booking?step=4`,
      metadata: {
        booking_id: booking.id,
        payment_type: 'subscription'
      }
    });

    // Update booking with session ID
    await supabaseClient
      .from("bookings")
      .update({ stripe_session_id: session.id })
      .eq("id", booking.id);

    logStep("Checkout session created", { sessionId: session.id, url: session.url });

    return new Response(JSON.stringify({ 
      url: session.url,
      booking_id: booking.id 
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