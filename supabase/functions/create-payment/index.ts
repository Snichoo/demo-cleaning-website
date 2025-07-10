import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

import { corsHeaders, logStep } from "./utils.ts";
import { sendConfirmationEmail } from "./email-service.ts";
import { CreatePaymentRequest } from "./types.ts";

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
    if (!stripeKey) {
      logStep("ERROR: STRIPE_SECRET_KEY not found in environment");
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    logStep("Stripe key verified");

    const requestBody: CreatePaymentRequest = await req.json();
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
      serviceType: bookingData.service_type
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
        payment_type: 'one_time',
        booking_service: bookingData.service_type,
        booking_email: bookingData.email
      }
    });

    logStep("Payment intent created", { 
      paymentIntentId: paymentIntent.id, 
      status: paymentIntent.status,
      amount: paymentIntent.amount
    });

    // Create booking record
    const bookingRecord = {
      service_type: bookingData.service_type,
      bedrooms: bookingData.bedrooms,
      bathrooms: bookingData.bathrooms,
      laundries: bookingData.laundries,
      storeys: bookingData.storeys,
      extras: bookingData.extras,
      frequency: bookingData.frequency,
      subtotal_cents: bookingData.subtotal_cents,
      gst_cents: bookingData.gst_cents,
      total_cents: bookingData.total_cents,
      discount_percentage: bookingData.discount_percentage || 0,
      preferred_date: bookingData.preferred_date,
      preferred_time: bookingData.preferred_time,
      is_flexible: bookingData.is_flexible,
      first_name: bookingData.first_name,
      last_name: bookingData.last_name,
      email: bookingData.email,
      mobile: bookingData.mobile,
      unit_number: bookingData.unit_number,
      street_address: bookingData.street_address,
      suburb: bookingData.suburb,
      postcode: bookingData.postcode,
      state: bookingData.state,
      entry_method: bookingData.entry_method,
      parking_info: bookingData.parking_info,
      pets_info: bookingData.pets_info,
      bond_clean_info: bookingData.bond_clean_info,
      special_notes: bookingData.special_notes,
      stripe_customer_id: customerId,
      payment_type: 'one_time',
      payment_status: paymentIntent.status === "succeeded" ? "paid" : "pending"
    };

    logStep("Attempting to create booking record", { recordKeys: Object.keys(bookingRecord) });

    const { data: booking, error: bookingError } = await supabaseClient
      .from("bookings")
      .insert(bookingRecord)
      .select()
      .single();

    if (bookingError) {
      logStep("ERROR creating booking", { 
        error: bookingError,
        code: bookingError.code,
        message: bookingError.message,
        details: bookingError.details
      });
      throw new Error(`Failed to create booking: ${bookingError.message}`);
    }

    logStep("Booking created successfully", { bookingId: booking.id });

    // Send confirmation email if payment succeeded
    if (paymentIntent.status === "succeeded") {
      try {
        await sendConfirmationEmail(booking);
        logStep("Confirmation email sent successfully");
      } catch (emailError) {
        logStep("Failed to send confirmation email", { error: emailError.message });
        // Don't fail the payment if email fails
      }
    }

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