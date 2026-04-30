import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY || process.env.RESEND_KEY || '';
const resend = new Resend(resendApiKey);

const escapeHtml = (value: unknown): string => {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

const row = (label: string, value: unknown) => {
  const display = value === null || value === undefined || value === '' ? 'Not provided' : escapeHtml(value);
  return `<p style="margin:4px 0;"><strong>${escapeHtml(label)}:</strong> ${display}</p>`;
};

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
    let data: any = req.body;
    if (!data) {
      data = {};
    } else if (typeof data === 'string') {
      try { data = JSON.parse(data); } catch { data = {}; }
    } else if (Buffer.isBuffer(data)) {
      try { data = JSON.parse(data.toString('utf8')); } catch { data = {}; }
    }

    if (!resendApiKey) {
      return res.status(500).json({ success: false, error: 'Missing RESEND_API_KEY on server' });
    }

    const {
      service,
      bedrooms,
      bathrooms,
      laundries,
      storeys,
      extras,
      frequency,
      date,
      time,
      isFlexible,
      contact = {},
      address = {},
      additionalInfo = {},
    } = data || {};

    const fullName = `${contact.firstName || ''} ${contact.lastName || ''}`.trim() || 'Unknown';
    const fullAddress = [address.unit, address.street, address.suburb, address.state, address.postcode]
      .filter(Boolean)
      .join(', ');

    const extrasList = Array.isArray(extras) && extras.length
      ? extras
          .map((e: any) =>
            typeof e === 'string'
              ? e
              : e?.name
                ? `${e.name}${e.quantity && e.quantity > 1 ? ` x${e.quantity}` : ''}`
                : ''
          )
          .filter(Boolean)
          .join(', ')
      : 'None';

    const adminEmailHtml = `
      <h2>New Booking Lead (Step 4 completed)</h2>
      <p>A customer filled out the booking form through step 4 but has not yet completed payment.</p>
      <h3>Service Details</h3>
      ${row('Service', service)}
      ${row('Bedrooms / Hours', bedrooms)}
      ${row('Bathrooms', bathrooms)}
      ${row('Laundries', laundries)}
      ${row('Storeys', storeys)}
      ${row('Extras', extrasList)}
      ${row('Frequency', frequency)}
      <h3>Schedule</h3>
      ${row('Date', date)}
      ${row('Time', time)}
      ${row('Flexible', isFlexible)}
      <h3>Contact</h3>
      ${row('Name', fullName)}
      ${row('Email', contact.email)}
      ${row('Mobile', contact.mobile)}
      <h3>Address</h3>
      ${row('Address', fullAddress)}
      <h3>Additional Info</h3>
      ${row('Entry', additionalInfo.entry)}
      ${row('Parking', additionalInfo.parking)}
      ${row('Pets', additionalInfo.pets)}
      ${row('Bond clean info', additionalInfo.bondClean)}
      ${row('Notes', additionalInfo.notes)}
    `;

    await resend.emails.send({
      from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
      to: 'sam@tidystarcleaning.com.au',
      replyTo: contact.email || undefined,
      subject: `New Booking Lead - ${fullName}${service ? ` (${service})` : ''}`,
      html: adminEmailHtml,
    });

    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error('Error sending lead email:', error);
    return res.status(500).json({ success: false, error: error.message || 'Failed to send lead' });
  }
}
