import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ message: "Method not allowed" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 405,
    });
  }

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      return new Response(JSON.stringify({ success: false, error: "RESEND_API_KEY is not set" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      });
    }

    const formData = await req.json();

    const selectedAddons: string[] = [];
    if (formData.insideOven) selectedAddons.push("Inside Oven");
    if (formData.rangeHood) selectedAddons.push("Range Hood");
    if (formData.interiorWindow) selectedAddons.push("Interior Windows");
    if (formData.exteriorWindows) selectedAddons.push("Exterior Windows");
    if (formData.insideCupboards) selectedAddons.push("Inside Cupboards");
    if (formData.slidingGlassDoors) selectedAddons.push("Sliding Glass Doors");
    if (formData.carpetSteamClean) selectedAddons.push("Carpet Steam Clean");
    if (formData.insideFridge) selectedAddons.push("Inside Fridge");
    if (formData.blindsShutters) selectedAddons.push("Blinds/Shutters");
    if (formData.smallBalcony) selectedAddons.push("Small Balcony");
    if (formData.largeBalcony) selectedAddons.push("Large Balcony");
    if (formData.wallsSpotClean) selectedAddons.push("Walls Spot Clean");
    if (formData.wallWashing) selectedAddons.push("Wall Washing");
    const addonsText = selectedAddons.length ? selectedAddons.join(", ") : "None selected";

    const adminEmailHtml = `
      <h2>New Cleaning Service Quote Request</h2>
      <h3>Contact Information:</h3>
      <p><strong>Name:</strong> ${formData.firstName} ${formData.lastName}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Phone:</strong> ${formData.mobile}</p>
      <h3>Service Details:</h3>
      <p><strong>Service Type:</strong> ${formData.serviceType}</p>
      <p><strong>Bedrooms:</strong> ${formData.bedrooms}</p>
      <p><strong>Bathrooms:</strong> ${formData.bathrooms}</p>
      <p><strong>Laundry:</strong> ${formData.laundry}</p>
      <p><strong>Levels:</strong> ${formData.levels}</p>
      <h3>Add-ons:</h3>
      <p>${addonsText}</p>
      <h3>Scheduling:</h3>
      <p><strong>Preferred Call Time:</strong> ${formData.preferredCallTime || 'Not specified'}</p>
      <p><strong>Service Date:</strong> ${formData.serviceDate}</p>
      <p><strong>Suburb:</strong> ${formData.suburb}</p>
      <h3>Additional Information:</h3>
      <p>${formData.additionalInfo || 'None provided'}</p>
    `;

    const customerEmailHtml = `
      <h2>Thank you for your quote request!</h2>
      <p>Dear ${formData.firstName},</p>
      <p>We've received your cleaning service quote request for your property in ${formData.suburb}. Our team will review your requirements and get back to you shortly with a personalized quote.</p>
      <h3>Your Request Summary:</h3>
      <p><strong>Service Type:</strong> ${formData.serviceType}</p>
      <p><strong>Property Size:</strong> ${formData.bedrooms} bedroom(s), ${formData.bathrooms} bathroom(s)</p>
      <p><strong>Add-ons:</strong> ${addonsText}</p>
      <p><strong>Preferred Service Date:</strong> ${formData.serviceDate}</p>
      <p>We'll contact you at ${formData.mobile} during your preferred time (${formData.preferredCallTime || 'Any time'}).</p>
      <p>If you have any questions in the meantime, please don't hesitate to contact us.</p>
      <p>Best regards,<br>TidyStar Cleaning Team</p>
    `;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${resendApiKey}`
      },
      body: JSON.stringify({
        from: 'TidyStar Quotes <quotes@tidystar.com.au>',
        to: ['sam.s.nichols2@gmail.com'],
        subject: `New Quote Request - ${formData.firstName} ${formData.lastName} - ${formData.suburb}`,
        html: adminEmailHtml,
      })
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Resend admin email failed: ${response.status} ${text}`);
    }

    const response2 = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${resendApiKey}`
      },
      body: JSON.stringify({
        from: 'TidyStar Cleaning <no-reply@tidystar.com.au>',
        to: [formData.email],
        subject: 'Your TidyStar Cleaning Quote Request',
        html: customerEmailHtml,
      })
    });

    if (!response2.ok) {
      const text = await response2.text();
      throw new Error(`Resend customer email failed: ${response2.status} ${text}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ success: false, error: message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});


