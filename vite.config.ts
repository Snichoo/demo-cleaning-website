import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  
  function devEmailApi() {
    return {
      name: "dev-email-api",
      configureServer(server) {
        // Contact form handler
        server.middlewares.use("/api/send-contact", async (req, res) => {
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "Content-Type");
          if (req.method === "OPTIONS") { res.statusCode = 200; res.end(); return; }
          if (req.method !== "POST") { res.statusCode = 405; res.end(JSON.stringify({ message: "Method not allowed" })); return; }
          try {
            let body = "";
            await new Promise<void>((resolve) => { req.on("data", (chunk) => (body += chunk)); req.on("end", () => resolve()); });
            const data = JSON.parse(body || "{}");
            const { Resend } = await import("resend");
            const resendKey = env.RESEND_API_KEY || env.RESEND_KEY || process.env.RESEND_API_KEY || process.env.RESEND_KEY;
            if (!resendKey) { res.statusCode = 500; res.end(JSON.stringify({ success: false, error: "Missing RESEND_API_KEY in .env" })); return; }
            const resend = new Resend(resendKey);

            await resend.emails.send({
              from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
              to: 'sam.s.nichols2@gmail.com',
              replyTo: data.email,
              subject: `New Contact Message - ${data.name}`,
              html: `<h2>New Contact Form Message</h2><p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p><h3>Message:</h3><p>${data.message}</p>`,
            });

            await resend.emails.send({
              from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
              to: data.email,
              subject: 'We received your message - TidyStar Cleaning',
              html: `<h2>Thanks for reaching out!</h2><p>Hi ${data.name},</p><p>We've received your message and will get back to you as soon as possible.</p><p>Best regards,<br>TidyStar Cleaning Team</p>`,
            });

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ success: true }));
          } catch (err: any) {
            res.statusCode = 500;
            res.end(JSON.stringify({ success: false, error: err?.message || 'Failed' }));
          }
        });

        // Booking lead handler (fires at end of step 4)
        server.middlewares.use("/api/send-lead", async (req, res) => {
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "Content-Type");
          if (req.method === "OPTIONS") { res.statusCode = 200; res.end(); return; }
          if (req.method !== "POST") { res.statusCode = 405; res.end(JSON.stringify({ message: "Method not allowed" })); return; }
          try {
            let body = "";
            await new Promise<void>((resolve) => { req.on("data", (chunk) => (body += chunk)); req.on("end", () => resolve()); });
            const data = JSON.parse(body || "{}");
            const { Resend } = await import("resend");
            const resendKey = env.RESEND_API_KEY || env.RESEND_KEY || process.env.RESEND_API_KEY || process.env.RESEND_KEY;
            if (!resendKey) { res.statusCode = 500; res.end(JSON.stringify({ success: false, error: "Missing RESEND_API_KEY in .env" })); return; }
            const resend = new Resend(resendKey);

            const esc = (v: any) => v === null || v === undefined ? '' : String(v)
              .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
            const row = (label: string, value: any) => {
              const display = value === null || value === undefined || value === '' ? 'Not provided' : esc(value);
              return `<p style="margin:4px 0;"><strong>${esc(label)}:</strong> ${display}</p>`;
            };

            const contact = data.contact || {};
            const address = data.address || {};
            const additionalInfo = data.additionalInfo || {};
            const fullName = `${contact.firstName || ''} ${contact.lastName || ''}`.trim() || 'Unknown';
            const fullAddress = [address.unit, address.street, address.suburb, address.state, address.postcode].filter(Boolean).join(', ');
            const extrasList = Array.isArray(data.extras) && data.extras.length
              ? data.extras.map((e: any) => typeof e === 'string' ? e : (e?.name ? `${e.name}${e.quantity && e.quantity > 1 ? ` x${e.quantity}` : ''}` : '')).filter(Boolean).join(', ')
              : 'None';

            const html = `
              <h2>New Booking Lead (Step 4 completed)</h2>
              <p>A customer filled out the booking form through step 4 but has not yet completed payment.</p>
              <h3>Service Details</h3>
              ${row('Service', data.service)}
              ${row('Bedrooms / Hours', data.bedrooms)}
              ${row('Bathrooms', data.bathrooms)}
              ${row('Laundries', data.laundries)}
              ${row('Storeys', data.storeys)}
              ${row('Extras', extrasList)}
              ${row('Frequency', data.frequency)}
              <h3>Schedule</h3>
              ${row('Date', data.date)}
              ${row('Time', data.time)}
              ${row('Flexible', data.isFlexible)}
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
              subject: `New Booking Lead - ${fullName}${data.service ? ` (${data.service})` : ''}`,
              html,
            });

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ success: true }));
          } catch (err: any) {
            res.statusCode = 500;
            res.end(JSON.stringify({ success: false, error: err?.message || 'Failed' }));
          }
        });

        // Quote form handler
        server.middlewares.use("/api/send-quote", async (req, res) => {
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
          res.setHeader("Access-Control-Allow-Headers", "Content-Type");
          if (req.method === "OPTIONS") {
            res.statusCode = 200;
            res.end();
            return;
          }
          if (req.method !== "POST") {
            res.statusCode = 405;
            res.end(JSON.stringify({ message: "Method not allowed" }));
            return;
          }
          try {
            let body = "";
            await new Promise<void>((resolve) => {
              req.on("data", (chunk) => (body += chunk));
              req.on("end", () => resolve());
            });
            const data = JSON.parse(body || "{}");
            const { Resend } = await import("resend");
            const resendKey = env.RESEND_API_KEY || env.RESEND_KEY || process.env.RESEND_API_KEY || process.env.RESEND_KEY;
            const resend = new Resend(resendKey);

            const selectedAddons: string[] = [];
            if (data.insideOven) selectedAddons.push("Inside Oven");
            if (data.rangeHood) selectedAddons.push("Range Hood");
            if (data.interiorWindow) selectedAddons.push("Interior Windows");
            if (data.exteriorWindows) selectedAddons.push("Exterior Windows");
            if (data.insideCupboards) selectedAddons.push("Inside Cupboards");
            if (data.slidingGlassDoors) selectedAddons.push("Sliding Glass Doors");
            if (data.carpetSteamClean) selectedAddons.push("Carpet Steam Clean");
            if (data.insideFridge) selectedAddons.push("Inside Fridge");
            if (data.blindsShutters) selectedAddons.push("Blinds/Shutters");
            if (data.smallBalcony) selectedAddons.push("Small Balcony");
            if (data.largeBalcony) selectedAddons.push("Large Balcony");
            if (data.wallsSpotClean) selectedAddons.push("Walls Spot Clean");
            if (data.wallWashing) selectedAddons.push("Wall Washing");
            const addonsText = selectedAddons.length ? selectedAddons.join(", ") : "None selected";

            const adminEmailHtml = `
              <h2>New Cleaning Service Quote Request</h2>
              <h3>Contact Information:</h3>
              <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
              <p><strong>Email:</strong> ${data.email}</p>
              <p><strong>Phone:</strong> ${data.mobile}</p>
              <h3>Service Details:</h3>
              <p><strong>Service Type:</strong> ${data.serviceType}</p>
              <p><strong>Bedrooms:</strong> ${data.bedrooms}</p>
              <p><strong>Bathrooms:</strong> ${data.bathrooms}</p>
              <p><strong>Laundry:</strong> ${data.laundry}</p>
              <p><strong>Levels:</strong> ${data.levels}</p>
              <h3>Add-ons:</h3>
              <p>${addonsText}</p>
              <h3>Scheduling:</h3>
              <p><strong>Preferred Call Time:</strong> ${data.preferredCallTime || 'Not specified'}</p>
              <p><strong>Service Date:</strong> ${data.serviceDate}</p>
              <p><strong>Suburb:</strong> ${data.suburb}</p>
              <h3>Additional Information:</h3>
              <p>${data.additionalInfo || 'None provided'}</p>
            `;

            if (!resendKey) {
              res.statusCode = 500;
              res.end(JSON.stringify({ success: false, error: "Missing RESEND_API_KEY in .env" }));
              return;
            }

            const adminEmail = await resend.emails.send({
              from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
              to: 'sam.s.nichols2@gmail.com',
              subject: `New Quote Request - ${data.firstName} ${data.lastName} - ${data.suburb}`,
              html: adminEmailHtml,
            });

            const customerEmailHtml = `
              <h2>Thank you for your quote request!</h2>
              <p>Dear ${data.firstName},</p>
              <p>We've received your request and will get back to you shortly.</p>
              <p><strong>Summary:</strong> ${data.serviceType} — ${data.bedrooms} bed / ${data.bathrooms} bath — Suburb: ${data.suburb}</p>
            `;

            await resend.emails.send({
              from: 'TidyStar Cleaning <contact@tidystarcleaning.com.au>',
              to: data.email,
              subject: 'Your TidyStar Cleaning Quote Request',
              html: customerEmailHtml,
            });

            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ success: true, adminEmailId: adminEmail.data?.id }));
          } catch (err: any) {
            res.statusCode = 500;
            res.end(JSON.stringify({ success: false, error: err?.message || 'Failed' }));
          }
        });
      },
    };
  }

  return ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && devEmailApi(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  });
});
