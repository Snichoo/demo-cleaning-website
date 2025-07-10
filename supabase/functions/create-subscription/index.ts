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
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  if (!resendApiKey) {
    throw new Error("RESEND_API_KEY is not set");
  }

  console.log('[CREATE-SUBSCRIPTION] Processing booking extras:', JSON.stringify(booking.extras, null, 2));

  // Format extras list with pricing and calculate total
  let extrasList = 'No extras selected';
  let extrasSubtotalCents = 0;
  
  if (booking.extras && Array.isArray(booking.extras) && booking.extras.length > 0) {
    const extrasHtml = booking.extras.map((extra: any) => {
      console.log('[CREATE-SUBSCRIPTION] Processing extra:', JSON.stringify(extra, null, 2));
      
      // Handle different extra formats
      if (typeof extra === 'object' && extra !== null) {
        const name = extra.name || extra.label || extra.title || 'Unknown Extra';
        let priceCents = 0;
        
        // Try to get price in cents first, then convert from dollars
        if (typeof extra.price_cents === 'number') {
          priceCents = extra.price_cents;
        } else if (typeof extra.price === 'number') {
          priceCents = Math.round(extra.price * 100);
        } else if (typeof extra.priceCents === 'number') {
          priceCents = extra.priceCents;
        }
        
        extrasSubtotalCents += priceCents;
        const priceDisplay = (priceCents / 100).toFixed(2);
        
        return `<tr><td style="padding: 5px 0; color: #666666; font-size: 14px;">${name}</td><td align="right" style="padding: 5px 0; color: #333333; font-size: 14px;">AUD ${priceDisplay}</td></tr>`;
      } else if (typeof extra === 'string') {
        return `<tr><td style="padding: 5px 0; color: #666666; font-size: 14px;" colspan="2">${extra}</td></tr>`;
      }
      return '';
    }).filter(Boolean);
    
    if (extrasHtml.length > 0) {
      extrasList = `<table border="0" cellpadding="0" cellspacing="0" width="100%">${extrasHtml.join('')}</table>`;
    }
  }

  // Calculate pricing breakdown
  const baseServiceCents = booking.subtotal_cents - extrasSubtotalCents;
  const baseServiceCost = (baseServiceCents / 100).toFixed(2);
  const extrasTotal = (extrasSubtotalCents / 100).toFixed(2);
  const subtotalDollars = (booking.subtotal_cents / 100).toFixed(2);
  const discountAmount = booking.discount_percentage 
    ? ((booking.subtotal_cents * booking.discount_percentage / 100) / 100).toFixed(2)
    : '0.00';

  const emailTemplate = `
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your TidyStar Cleaning Receipt</title>
    <style>
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; }
        
        img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        table { border-collapse: collapse; }
        body { height: 100%; margin: 0; padding: 0; width: 100%; }
        
        @media screen and (max-width: 600px) {
            .mobile-hide { display: none; }
            .mobile-center { text-align: center; }
            .container { padding: 0; width: 100%; }
            .content { padding: 10px; }
            .price-row td { display: block; width: 100%; text-align: left; }
            .two-column td { display: block; width: 100%; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
            <td align="center" style="padding: 40px 0;">
                <table class="container" border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <tr>
                        <td align="center" style="background-color: #f8f9fa; padding: 40px 20px; border-radius: 8px 8px 0 0; border-bottom: 3px solid #3C83F6;">
                            <img src="https://tidystarcleaning.com.au/lovable-uploads/1ed2297d-7264-473a-8ff6-5e76a56948df.png" alt="TidyStar Cleaning" width="240" style="display: block; margin: 0 auto 15px auto; max-width: 240px; height: auto;">
                            <p style="margin: 10px 0 0 0; color: #6b7280; font-size: 16px;">Professional Cleaning Services</p>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 40px 40px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td>
                                        <h2 style="margin: 0 0 20px 0; color: #3C83F6; font-size: 24px;">Booking Confirmation &amp; Receipt</h2>
                                        <p style="margin: 0 0 20px 0; color: #666666; font-size: 16px;">
                                            Thank you for choosing TidyStar Cleaning, ${booking.first_name}. Here are your booking details:
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 0 40px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f3f4f6; border-radius: 8px; padding: 20px;">
                                <tr>
                                    <td>
                                        <p style="margin: 0; color: #666666; font-size: 14px;">Booking Reference</p>
                                        <p style="margin: 5px 0 0 0; color: #3C83F6; font-size: 20px; font-weight: bold;">${booking.id}</p>
                                    </td>
                                    <td align="right">
                                        <p style="margin: 0; color: #666666; font-size: 14px;">Booking Date</p>
                                        <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px;">${new Date().toLocaleDateString('en-AU')}</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Customer Information</h3>
                            <table class="two-column" border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td width="50%" style="padding-right: 10px;">
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            <strong>Name:</strong> ${booking.first_name} ${booking.last_name}<br>
                                            <strong>Email:</strong> ${booking.email}<br>
                                            <strong>Phone:</strong> ${booking.mobile || 'N/A'}
                                        </p>
                                    </td>
                                    <td width="50%" style="padding-left: 10px;">
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            <strong>Service Address:</strong><br>
                                            ${booking.unit_number || ''} ${booking.street_address}<br>
                                            ${booking.suburb}, ${booking.state} ${booking.postcode}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Service Details</h3>
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td style="padding: 10px 0;">
                                        <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Service Type:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.service_type}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Frequency:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.frequency}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Scheduled Date:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.preferred_date || 'TBD'} at ${booking.preferred_time || 'TBD'}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td width="50%" style="color: #666666; font-size: 14px; padding: 5px 0;">
                                                    <strong>Property Details:</strong>
                                                </td>
                                                <td width="50%" style="color: #333333; font-size: 14px; padding: 5px 0;">
                                                    ${booking.bedrooms || '0'} Bed, ${booking.bathrooms || '0'} Bath, ${booking.laundries || '0'} Laundry, ${booking.storeys || '1'} Storey
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Selected Extras</h3>
                            <div style="color: #666666; font-size: 14px; line-height: 1.6;">
                                ${extrasList}
                            </div>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px 0 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Special Instructions</h3>
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Entry Method:</strong> ${booking.entry_method || 'Standard entry'}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Parking:</strong> ${booking.parking_info || 'Standard parking'}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Pets:</strong> ${booking.pets_info || 'No pets'}
                                    </td>
                                </tr>
                                <tr>
                                    <td style="color: #666666; font-size: 14px; padding: 5px 0;">
                                        <strong>Additional Notes:</strong> ${booking.special_notes || 'No additional notes'}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <tr>
                        <td class="content" style="padding: 30px 40px;">
                            <h3 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Payment Summary</h3>
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Base Service (${booking.service_type})</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0;"><span>AUD </span>${baseServiceCost}</td>
                                </tr>
                                ${extrasSubtotalCents > 0 ? `<tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Extras</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0;"><span>AUD </span>${extrasTotal}</td>
                                </tr>` : ''}
                                <tr class="price-row" style="border-top: 1px solid #e5e7eb;">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0; padding-top: 12px;">Subtotal</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0; padding-top: 12px;"><span>AUD </span>${subtotalDollars}</td>
                                </tr>
                                ${booking.discount_percentage && booking.discount_percentage > 0 ? `<tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">Discount (${booking.discount_percentage}%)</td>
                                    <td align="right" style="color: #16a34a; font-size: 14px; padding: 8px 0;"><span>-AUD </span>${discountAmount}</td>
                                </tr>` : ''}
                                <tr class="price-row">
                                    <td style="color: #666666; font-size: 14px; padding: 8px 0;">GST</td>
                                    <td align="right" style="color: #333333; font-size: 14px; padding: 8px 0;"><span>AUD </span>${(booking.gst_cents / 100).toFixed(2)}</td>
                                </tr>
                                <tr class="price-row">
                                    <td style="color: #333333; font-size: 18px; font-weight: bold; padding: 15px 0; border-top: 2px solid #e5e7eb;">Total Amount</td>
                                    <td align="right" style="color: #3C83F6; font-size: 24px; font-weight: bold; padding: 15px 0; border-top: 2px solid #e5e7eb;"><span>AUD </span>${(booking.total_cents / 100).toFixed(2)}</td>
                                </tr>
                            </table>
                            <p style="margin: 15px 0 0 0; color: #666666; font-size: 14px;">
                                <strong>Payment Status:</strong> <span style="color: #16a34a; text-transform: capitalize;">${booking.payment_status === 'paid' ? 'Paid' : 'Pending'}</span>
                            </p>
                        </td>
                    </tr>
                    
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px 40px; border-radius: 0 0 8px 8px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                    <td align="center">
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            <strong>Need help?</strong> We are here for you.
                                        </p>
                                        <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                                            📧 info@tidystar.com.au | 📞 +61 123 456 789
                                        </p>
                                        <p style="margin: 0; color: #999999; font-size: 12px;">
                                            © 2024 TidyStar Cleaning. All rights reserved.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
  `;

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${resendApiKey}`
    },
    body: JSON.stringify({
      from: "TidyStar Cleaning <contact@tidystarcleaning.com.au>",
      to: [booking.email, "sam.s.nichols2@gmail.com"],
      subject: "Your TidyStar Cleaning Booking Confirmation",
      html: emailTemplate
    })
  });

  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(`Resend API error: ${response.status} - ${errorData}`);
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
      is_flexible: bookingData.is_flexible === 'yes' || bookingData.is_flexible === 'yes-time-only' || bookingData.is_flexible === true,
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