import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CAPTURE-PAYMENTS] ${step}${detailsStr}`);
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
    logStep("Capture job started");

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2023-10-16",
    });

    // Get bookings that need capture (service date was yesterday)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const targetDate = yesterday.toISOString().split('T')[0]; // YYYY-MM-DD format

    logStep("Looking for bookings to capture", { targetDate });

    const { data: bookings, error: bookingsError } = await supabaseService
      .from("bookings")
      .select("*")
      .eq("preferred_date", targetDate)
      .eq("payment_status", "authorized")
      .not("stripe_payment_intent_id", "is", null);

    if (bookingsError) {
      throw new Error(`Failed to fetch bookings: ${bookingsError.message}`);
    }

    logStep(`Found ${bookings?.length || 0} bookings to capture`);

    let successCount = 0;
    let failureCount = 0;

    for (const booking of bookings || []) {
      try {
        logStep(`Processing booking ${booking.id}`, { 
          email: booking.email, 
          totalCents: booking.total_cents,
          paymentIntentId: booking.stripe_payment_intent_id
        });

        // Capture the previously authorized payment
        const paymentIntent = await stripe.paymentIntents.capture(
          booking.stripe_payment_intent_id,
          {
            amount_to_capture: booking.total_cents // Can be less than authorized if needed
          }
        );

        // Update booking status to captured
        const { error: updateError } = await supabaseService
          .from("bookings")
          .update({
            payment_status: 'captured',
            capture_date: new Date().toISOString()
          })
          .eq("id", booking.id);

        if (updateError) {
          throw new Error(`Failed to update booking: ${updateError.message}`);
        }

        logStep(`Successfully captured payment for booking ${booking.id}`, {
          paymentIntentId: paymentIntent.id,
          status: paymentIntent.status,
          amountCaptured: booking.total_cents
        });

        // TODO: Send payment receipt email to customer
        
        successCount++;

      } catch (error) {
        failureCount++;
        const errorMessage = error instanceof Error ? error.message : String(error);
        logStep(`Failed to capture payment for booking ${booking.id}`, { error: errorMessage });

        // Check if authorization expired
        if (error.code === 'charge_expired_for_capture') {
          await supabaseService
            .from("bookings")
            .update({
              payment_status: 'expired',
              payment_error: 'Authorization expired - please contact customer for re-payment'
            })
            .eq("id", booking.id);
        } else {
          await supabaseService
            .from("bookings")
            .update({
              payment_status: 'capture_failed',
              payment_error: errorMessage
            })
            .eq("id", booking.id);
        }

        // TODO: Send capture failure email to customer and admin
      }
    }

    logStep("Capture job completed", { 
      totalBookings: bookings?.length || 0,
      successCount,
      failureCount 
    });

    return new Response(JSON.stringify({
      success: true,
      processed: bookings?.length || 0,
      captured: successCount,
      failed: failureCount
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in capture job", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});