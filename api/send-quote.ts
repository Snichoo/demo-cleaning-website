import { Resend } from 'resend';

// Allow fallback API key via RESEND_API_KEY or RESEND_KEY for convenience
const resendApiKey = process.env.RESEND_API_KEY || process.env.RESEND_KEY || '';
const resend = new Resend(resendApiKey);

export default async function handler(req: any, res: any) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    let formData: any = req.body;
    if (!formData) {
      formData = {};
    } else if (typeof formData === 'string') {
      try {
        formData = JSON.parse(formData);
      } catch {
        // keep as string if not JSON
      }
    } else if (Buffer.isBuffer(formData)) {
      try {
        formData = JSON.parse(formData.toString('utf8'));
      } catch {
        formData = { raw: formData.toString('utf8') };
      }
    }
    if (!resendApiKey) {
      return res.status(500).json({ success: false, error: 'Missing RESEND_API_KEY on server' });
    }
    
    // Format add-ons list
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
    
    const addonsText = selectedAddons.length > 0 
      ? selectedAddons.join(", ") 
      : "None selected";

    // Send email to business owner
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

    // Send email to customer
    const customerEmailHtml = `
      <h2>Thank you for your quote request!</h2>
      <p>Dear ${formData.firstName},</p>
      
      <p>We've received your cleaning service quote request for your property in ${formData.suburb}. Our team will review your requirements and get back to you shortly with a personalised quote.</p>
      
      <h3>Your Request Summary:</h3>
      <p><strong>Service Type:</strong> ${formData.serviceType}</p>
      <p><strong>Property Size:</strong> ${formData.bedrooms} bedroom(s), ${formData.bathrooms} bathroom(s)</p>
      <p><strong>Add-ons:</strong> ${addonsText}</p>
      <p><strong>Preferred Service Date:</strong> ${formData.serviceDate}</p>
      
      <p>We'll contact you at ${formData.mobile} during your preferred time (${formData.preferredCallTime || 'Any time'}).</p>
      
      <p>If you have any questions in the meantime, please don't hesitate to contact us.</p>
      
      <p>Best regards,<br>
      TidyStar Cleaning Team</p>
    `;

    // Send emails using Resend
    const adminEmail = await resend.emails.send({
      // Use a Resend-provided domain to avoid domain verification issues
      from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
      to: 'sam.s.nichols2@gmail.com',
      subject: `New Quote Request - ${formData.firstName} ${formData.lastName} - ${formData.suburb}`,
      html: adminEmailHtml,
    });

    const customerEmail = await resend.emails.send({
      from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
      to: formData.email,
      subject: 'Your TidyStar Cleaning Quote Request',
      html: customerEmailHtml,
    });

    return res.status(200).json({ 
      success: true, 
      message: 'Quote request sent successfully',
      adminEmailId: adminEmail.data?.id,
      customerEmailId: customerEmail.data?.id
    });
  } catch (error: any) {
    console.error('Error processing quote request:', error);
    return res.status(500).json({ 
      success: false, 
      error: error.message || 'Failed to send quote request' 
    });
  }
}
