import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY || process.env.RESEND_KEY || '';
const resend = new Resend(resendApiKey);

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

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
      try { formData = JSON.parse(formData); } catch { /* keep as string */ }
    } else if (Buffer.isBuffer(formData)) {
      try { formData = JSON.parse(formData.toString('utf8')); } catch { formData = {}; }
    }

    if (!resendApiKey) {
      return res.status(500).json({ success: false, error: 'Missing RESEND_API_KEY on server' });
    }

    const { name, email, phone, message } = formData;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Name, email, and message are required' });
    }

    // Send notification to business owner
    const adminEmailHtml = `
      <h2>New Contact Form Message</h2>
      <h3>Contact Details:</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <h3>Message:</h3>
      <p>${message}</p>
    `;

    await resend.emails.send({
      from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
      to: 'sam.s.nichols2@gmail.com',
      replyTo: email,
      subject: `New Contact Message - ${name}`,
      html: adminEmailHtml,
    });

    // Send confirmation to customer
    const customerEmailHtml = `
      <h2>Thanks for reaching out!</h2>
      <p>Hi ${name},</p>
      <p>We've received your message and will get back to you as soon as possible.</p>
      <p><strong>Your message:</strong></p>
      <blockquote style="border-left: 3px solid #ccc; padding-left: 12px; color: #555;">${message}</blockquote>
      <p>If you need immediate assistance, give us a call at <strong>0410 043 321</strong>.</p>
      <p>Best regards,<br>TidyStar Cleaning Team</p>
    `;

    await resend.emails.send({
      from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
      to: email,
      subject: 'We received your message - TidyStar Cleaning',
      html: customerEmailHtml,
    });

    return res.status(200).json({ success: true, message: 'Message sent successfully' });
  } catch (error: any) {
    console.error('Error sending contact email:', error);
    return res.status(500).json({ success: false, error: error.message || 'Failed to send message' });
  }
}
