import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import Stripe from "https://esm.sh/stripe@14.21.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[STRIPE-WEBHOOK] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Webhook received");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) {
      throw new Error("STRIPE_SECRET_KEY is not set");
    }

    const stripe = new Stripe(stripeKey, { apiVersion: "2023-10-16" });
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
      { auth: { persistSession: false } }
    );

    const body = await req.text();
    const signature = req.headers.get("stripe-signature");
    
    if (!signature) {
      throw new Error("No Stripe signature found");
    }

    // Verify webhook signature (you'll need to set STRIPE_WEBHOOK_SECRET)
    let event;
    try {
      const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
      if (webhookSecret) {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      } else {
        // For testing without webhook secret
        event = JSON.parse(body);
      }
    } catch (err) {
      logStep("Webhook signature verification failed", { error: err.message });
      throw new Error(`Webhook signature verification failed: ${err.message}`);
    }

    logStep("Processing webhook event", { type: event.type, id: event.id });

    // Handle payment succeeded for our delayed payment subscriptions
    if (event.type === "invoice.payment_succeeded") {
      const invoice = event.data.object;
      const subscriptionId = invoice.subscription;
      
      logStep("Invoice payment succeeded", { 
        invoiceId: invoice.id, 
        subscriptionId,
        amount: invoice.amount_paid,
        metadata: invoice.metadata
      });

      // Check if this is one of our service payments (one-time or recurring)
      if (invoice.metadata?.type === "one_time_service" || 
          invoice.metadata?.type === "recurring_service" ||
          (invoice.lines?.data?.[0]?.price?.metadata?.one_time_service === "true")) {
        
        const isOneTime = invoice.metadata?.type === "one_time_service" || 
                         invoice.lines?.data?.[0]?.price?.metadata?.one_time_service === "true";
        
        logStep("Processing service payment", { 
          type: isOneTime ? "one-time" : "recurring",
          frequency: invoice.metadata?.frequency || invoice.lines?.data?.[0]?.price?.metadata?.frequency,
          invoiceStatus: invoice.status,
          invoiceTotal: invoice.total,
          amountPaid: invoice.amount_paid,
          billingReason: invoice.billing_reason
        });

        // Find booking by subscription ID
        const { data: bookings, error: bookingError } = await supabase
          .from("bookings")
          .select("id, email, service_type, frequency")
          .eq("stripe_subscription_id", subscriptionId)
          .limit(1);

        if (bookingError) {
          logStep("Error finding booking", { error: bookingError });
          throw new Error(`Failed to find booking: ${bookingError.message}`);
        }

        if (bookings && bookings.length > 0) {
          const booking = bookings[0];
          
          // Update booking status to paid
          const { error: updateError } = await supabase
            .from("bookings")
            .update({ 
              payment_status: "paid",
              capture_date: new Date().toISOString(),
              updated_at: new Date().toISOString()
            })
            .eq("id", booking.id);

          if (updateError) {
            logStep("Error updating booking status", { error: updateError });
            throw new Error(`Failed to update booking: ${updateError.message}`);
          }

          logStep("Booking payment completed", { 
            bookingId: booking.id,
            email: booking.email,
            service: booking.service_type,
            frequency: booking.frequency
          });

          // Cancel subscription if it's a one-time service
          if (isOneTime || booking.frequency === "one-time") {
            try {
              logStep("Cancelling one-time subscription", { subscriptionId });
              await stripe.subscriptions.cancel(subscriptionId);
              logStep("One-time subscription cancelled successfully", { subscriptionId });
            } catch (cancelError) {
              logStep("Error cancelling subscription", { 
                subscriptionId, 
                error: cancelError.message 
              });
              // Don't throw here as the payment was successful
            }
          }

          // TODO: Send confirmation email here if needed
          // await sendConfirmationEmail(booking);
        } else {
          logStep("No booking found for subscription", { subscriptionId });
        }
      }
    }

    // Handle failed payments
    if (event.type === "invoice.payment_failed") {
      const invoice = event.data.object;
      const subscriptionId = invoice.subscription;
      
      logStep("Invoice payment failed", { 
        invoiceId: invoice.id, 
        subscriptionId,
        amount: invoice.amount_due
      });

      // Update booking status to failed
      const { error: updateError } = await supabase
        .from("bookings")
        .update({ 
          payment_status: "failed",
          payment_error: "Payment failed during automatic capture",
          updated_at: new Date().toISOString()
        })
        .eq("stripe_subscription_id", subscriptionId);

      if (updateError) {
        logStep("Error updating failed payment", { error: updateError });
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR in webhook", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});