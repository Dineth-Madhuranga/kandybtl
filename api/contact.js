// POST /api/contact — Vercel serverless function that emails website enquiries via SMTP (Nodemailer).
// In local dev (`npm run dev`) the Vite dev server runs this same file; put the variables in .env.
//
// Required environment variables (Vercel → Project → Settings → Environment Variables):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
// Optional:
//   SMTP_SECURE  "true" for port 465 (default: true when SMTP_PORT is 465)
//   CONTACT_TO   team inbox for enquiries (default: talk@kandybtl.lk); the visitor also gets a confirmation
//   CONTACT_FROM sender shown on the email (default: SMTP_USER)
//   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret. When set, every submission must pass the
//                         Turnstile check (pair it with VITE_TURNSTILE_SITE_KEY for the widget).
import nodemailer from 'nodemailer';
import { teamNotification, visitorConfirmation, logoAttachment } from './_lib/emails.js';

const LIMITS = { name: 100, email: 200, company: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Works with Vercel's parsed req.body and with a raw Node request (Vite dev server)
const readBody = async (req) => {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
    return req.body ?? {};
  }
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 100_000) break;
  }
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
};

const send = (res, status, data) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
};

// Cloudflare Turnstile: confirm the visitor passed the spam check (tokens are single-use, valid 5 min)
const verifyTurnstile = async (token, ip) => {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token || typeof token !== 'string' || token.length > 2048) return { ok: false, codes: ['missing-input-response'] };

  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    const data = await r.json();
    return { ok: data.success === true, codes: data['error-codes'] || [] };
  } catch (err) {
    console.error('Contact form: Turnstile verification request failed:', err);
    return { ok: false, codes: ['verification-unavailable'] };
  }
};

const clientIp = (req) => {
  const fwd = req.headers?.['x-forwarded-for'];
  return (typeof fwd === 'string' && fwd.split(',')[0].trim()) || req.headers?.['x-real-ip'] || req.socket?.remoteAddress || '';
};

let transporter;
const getTransporter = () => {
  if (transporter) return transporter;
  const port = Number(process.env.SMTP_PORT) || 465;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // Fail fast so the visitor sees an error instead of waiting minutes (and Vercel doesn't time out first)
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return transporter;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { success: false, message: 'Method not allowed' });
  }

  const body = await readBody(req);

  // Honeypot: bots fill hidden fields; pretend success so they don't retry
  if (body.botcheck) return send(res, 200, { success: true });

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const company = String(body.company ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (!name || !email || !message) {
    return send(res, 400, { success: false, message: 'Please fill in your name, email and message.' });
  }
  if (!EMAIL_RE.test(email)) {
    return send(res, 400, { success: false, message: 'Please enter a valid email address.' });
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || company.length > LIMITS.company || message.length > LIMITS.message) {
    return send(res, 400, { success: false, message: 'One of the fields is too long.' });
  }

  const check = await verifyTurnstile(body.turnstileToken, clientIp(req));
  if (!check.ok) {
    console.warn('Contact form: Turnstile check failed:', check.codes.join(', '));
    return send(res, 400, { success: false, message: 'The security check failed or expired.' });
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  const missing = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'].filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(`Contact form: missing environment variable(s): ${missing.join(', ')}`);
    return send(res, 500, { success: false, message: 'Email is not configured on the server.' });
  }

  const to = process.env.CONTACT_TO || 'talk@kandybtl.lk';
  const fromAddress = process.env.CONTACT_FROM || SMTP_USER;
  const transport = getTransporter();

  // 1. Enquiry to the Kandy BTL team (must succeed). Replying answers the visitor.
  const team = teamNotification({ name, email, company, message });
  try {
    await transport.sendMail({
      from: { name: 'Kandy BTL Website', address: fromAddress },
      to,
      replyTo: { name, address: email },
      subject: team.subject,
      text: team.text,
      html: team.html,
      attachments: [logoAttachment()],
    });
  } catch (err) {
    console.error('Contact form: failed to send enquiry email:', err);
    return send(res, 502, { success: false, message: 'Could not send your message right now.' });
  }

  // 2. Confirmation to the visitor. The enquiry is already delivered, so a failure here is only logged.
  const confirmation = visitorConfirmation({ name });
  try {
    await transport.sendMail({
      from: { name: 'Kandy BTL', address: fromAddress },
      to: { name, address: email },
      replyTo: { name: 'Kandy BTL', address: to },
      subject: confirmation.subject,
      text: confirmation.text,
      html: confirmation.html,
      attachments: [logoAttachment()],
    });
  } catch (err) {
    console.error('Contact form: enquiry delivered, but the confirmation email to the visitor failed:', err);
  }

  return send(res, 200, { success: true });
}
