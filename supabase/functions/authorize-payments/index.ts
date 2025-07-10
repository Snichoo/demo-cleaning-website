import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[AUTHORIZE-PAYMENTS] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseService = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Authorization job started");

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Get bookings that need authorization (service date is 2 days from now)
    const twoDaysFromNow = new Date();
    twoDaysFromNow.setDate(twoDaysFromNow.getDate() + 2);
    const targetDate = twoDaysFromNow.toISOString().split('T')[0]; // YYYY-MM-DD format

    logStep("Looking for bookings to authorize", { targetDate });

    const { data: bookings, error: bookingsError } = await supabaseService
      .from("bookings")
      .select("*")
      .eq("preferred_date", targetDate)
      .eq("payment_status", "payment_method_saved");

    if (bookingsError) {
      throw new Error(`Failed to fetch bookings: ${bookingsError.message}`);
    }

    logStep(`Found ${bookings?.length || 0} bookings to authorize`);

    let successCount = 0;
    let failureCount = 0;

    for (const booking of bookings || []) {
      try {
        logStep(`Processing booking ${booking.id}`, { 
          email: booking.email, 
          totalCents: booking.total_cents 
        });

        // Create PaymentIntent with manual capture (authorization only)
        const paymentIntent = await stripe.paymentIntents.create({
          amount: booking.total_cents,
          currency: 'aud',
          customer: booking.stripe_customer_id,
          payment_method: booking.stripe_payment_method_id,
          capture_method: 'manual', // This creates a hold without capturing
          confirm: true,
          metadata: {
            booking_id: booking.id,
            service_date: booking.preferred_date,
            authorization_date: new Date().toISOString()
          }
        });

        // Update booking with PaymentIntent ID and status
        const { error: updateError } = await supabaseService
          .from("bookings")
          .update({
            stripe_payment_intent_id: paymentIntent.id,
            payment_status: 'authorized',
            authorization_date: new Date().toISOString()
          })
          .eq("id", booking.id);

        if (updateError) {
          throw new Error(`Failed to update booking: ${updateError.message}`);
        }

        logStep(`Successfully authorized payment for booking ${booking.id}`, {
          paymentIntentId: paymentIntent.id,
          status: paymentIntent.status
        });

        // TODO: Send authorization confirmation email to customer
        
        successCount++;

      } catch (error) {
        failureCount++;
        const errorMessage = error instanceof Error ? error.message : String(error);
        logStep(`Failed to authorize payment for booking ${booking.id}`, { error: errorMessage });

        // Update booking with error status
        await supabaseService
          .from("bookings")
          .update({
            payment_status: 'authorization_failed',
            payment_error: errorMessage
          })
          .eq("id", booking.id);

        // TODO: Send authorization failure email to customer and admin
      }
    }

    logStep("Authorization job completed", { 
      totalBookings: bookings?.length || 0,
      successCount,
      failureCount 
    });

    return new Response(JSON.stringify({
      success: true,
      processed: bookings?.length || 0,
      authorized: successCount,
      failed: failureCount
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in authorization job", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});