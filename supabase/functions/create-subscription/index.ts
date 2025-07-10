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

const sendConfirmationEmail = async (booking: any) => {
  const mailerSendApiKey = Deno.env.get("MAILERSEND_API_KEY");
  if (!mailerSendApiKey) {
    throw new Error("MAILERSEND_API_KEY is not set");
  }

  // Format extras list
  const extrasList = booking.extras && Array.isArray(booking.extras) && booking.extras.length > 0
    ? booking.extras.join(', ')
    : 'No extras selected';

  // Calculate discount amount
  const subtotalDollars = (booking.subtotal_cents / 100).toFixed(2);
  const discountAmount = booking.discount_percentage 
    ? ((booking.subtotal_cents * booking.discount_percentage / 100) / 100).toFixed(2)
    : '0.00';

  const emailData = {
    from: {
      email: "noreply@tidystar.com.au",
      name: "TidyStar Cleaning"
    },
    to: [
      {
        email: booking.email
      }
    ],
    subject: "Your TidyStar Cleaning Booking Confirmation",
    template_id: "3z0vklojzwxg7qrx",
    personalization: [
      {
        email: booking.email,
        data: {
          booking_id: booking.id,
          booking_date: new Date().toLocaleDateString('en-AU'),
          first_name: booking.first_name,
          customer_name: `${booking.first_name} ${booking.last_name}`,
          email: booking.email,
          mobile: booking.mobile || 'N/A',
          unit_number: booking.unit_number || '',
          street_address: booking.street_address,
          suburb: booking.suburb,
          state: booking.state,
          postcode: booking.postcode,
          service_type: booking.service_type,
          frequency: booking.frequency,
          preferred_date: booking.preferred_date || 'TBD',
          preferred_time: booking.preferred_time || 'TBD',
          bedrooms: booking.bedrooms?.toString() || '0',
          bathrooms: booking.bathrooms?.toString() || '0',
          laundries: booking.laundries?.toString() || '0',
          storeys: booking.storeys?.toString() || '1',
          extras_list: extrasList,
          entry_method: booking.entry_method || 'Standard entry',
          parking_info: booking.parking_info || 'Standard parking',
          pets_info: booking.pets_info || 'No pets',
          special_notes: booking.special_notes || 'No additional notes',
          subtotal: subtotalDollars,
          discount_percentage: booking.discount_percentage?.toString() || '0',
          discount_amount: discountAmount,
          gst_amount: (booking.gst_cents / 100).toFixed(2),
          total_amount: (booking.total_cents / 100).toFixed(2),
          payment_status: booking.payment_status === 'paid' ? 'Paid' : 'Pending',
          company_name: 'TidyStar Cleaning',
          company_email: 'info@tidystar.com.au',
          company_phone: '+61 123 456 789'
        }
      }
    ]
  };

  const response = await fetch('https://api.mailersend.com/v1/email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      'Authorization': `Bearer ${mailerSendApiKey}`
    },
    body: JSON.stringify(emailData)
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`MailerSend API error: ${response.status} - ${errorData}`);
  }

  return await response.json();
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
      frequency: bookingData.frequency,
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

    logStep("Billing interval determined", { interval, intervalCount });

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

    logStep("Product and price created", { productId: product.id, priceId: price.id });

    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: price.id }],
      default_payment_method: paymentMethodId,
      expand: ['latest_invoice.payment_intent'],
      metadata: {
        payment_type: 'subscription',
        booking_service: bookingData.service_type,
        booking_email: bookingData.email
      }
    });

    logStep("Subscription created", { 
      subscriptionId: subscription.id, 
      status: subscription.status,
      amount: bookingData.total_cents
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
      stripe_subscription_id: subscription.id,
      payment_type: 'subscription',
      payment_status: subscription.status === "active" ? "paid" : "pending"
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

    // Send confirmation email via MailerSend if subscription is active
    if (subscription.status === "active") {
      try {
        await sendConfirmationEmail(booking);
        logStep("Confirmation email sent successfully");
      } catch (emailError) {
        logStep("Failed to send confirmation email", { error: emailError.message });
        // Don't fail the payment if email fails
      }
    }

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
    logStep("ERROR in create-subscription", { 
      message: errorMessage,
      stack: error instanceof Error ? error.stack : undefined
    });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});