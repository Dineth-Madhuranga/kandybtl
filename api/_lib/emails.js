// HTML + plain-text emails for the contact form, styled to match the website
// (dark "vanta" background, royal-blue brand, light-blue labels, square buttons).
// Email clients ignore <style> sheets and web fonts unevenly, so everything is
// table-based with inline styles and safe font fallbacks.
// Files under api/_lib are not deployed as their own functions (leading underscore).
import { BRAND, LOCATIONS } from '../../src/data/siteContent.js';
import { SITE_URL } from '../../src/data/seo.js';
import { LOGO_CID, LOGO_WIDTH, LOGO_HEIGHT, logoAttachment } from './logo.js';

export { logoAttachment };

const C = {
  vanta: '#0A0A0C',
  asphalt: '#16161A',
  line: '#26262C',
  brand: '#193D99',
  brandLight: '#9DBCD6',
  chalk: '#F3F3F3',
  concrete: '#8A8A93',
  soft: '#C9C9CF',
};
const FONT_DISPLAY = "'Space Grotesk', 'Helvetica Neue', Helvetica, Arial, sans-serif";
const FONT_BODY = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";

const HQ = LOCATIONS[0];
const PHONE_HREF = `tel:${BRAND.phone.replace(/\s/g, '')}`;
const WHATSAPP_HREF = `https://wa.me/${BRAND.whatsapp.number}?text=${encodeURIComponent(BRAND.whatsapp.message)}`;

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const nl2br = (s) => escapeHtml(s).replace(/\r?\n/g, '<br>');

/** First name for greetings: letters only, short, so the auto-reply can't carry injected text */
export const greetingName = (name) => {
  const first = String(name).trim().split(/\s+/)[0] || '';
  const clean = first.replace(/[^\p{L}'.-]/gu, '').slice(0, 30);
  return clean || 'there';
};

// ─── Building blocks ───

const eyebrow = (text) =>
  `<p style="margin:0 0 14px;font-family:${FONT_BODY};font-size:12px;line-height:18px;letter-spacing:3px;text-transform:uppercase;color:${C.brandLight};">${text}</p>`;

const heading = (text) =>
  `<h1 style="margin:0;font-family:${FONT_DISPLAY};font-size:34px;line-height:36px;font-weight:700;letter-spacing:-0.5px;text-transform:uppercase;color:${C.chalk};">${text}</h1>`;

const paragraph = (html, { color = C.soft, margin = '0 0 16px' } = {}) =>
  `<p style="margin:${margin};font-family:${FONT_BODY};font-size:15px;line-height:24px;color:${color};">${html}</p>`;

const button = (href, label, { solid = true } = {}) => `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:0 8px 8px 0;">
    <tr>
      <td bgcolor="${solid ? C.brand : C.asphalt}" style="background:${solid ? C.brand : C.asphalt};border:1px solid ${solid ? C.brand : '#3A3A42'};">
        <a href="${escapeHtml(href)}" target="_blank" style="display:inline-block;padding:15px 26px;font-family:${FONT_DISPLAY};font-size:13px;line-height:16px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${C.chalk};text-decoration:none;">${label}</a>
      </td>
    </tr>
  </table>`;

const detailRow = (label, valueHtml, last = false) => `
  <tr>
    <td valign="top" width="130" style="padding:14px 0;${last ? '' : `border-bottom:1px solid ${C.line};`}font-family:${FONT_BODY};font-size:11px;line-height:20px;letter-spacing:2px;text-transform:uppercase;color:${C.brandLight};">${label}</td>
    <td valign="top" style="padding:14px 0;${last ? '' : `border-bottom:1px solid ${C.line};`}font-family:${FONT_BODY};font-size:15px;line-height:20px;color:${C.chalk};">${valueHtml}</td>
  </tr>`;

const link = (href, text, color = C.chalk) =>
  `<a href="${escapeHtml(href)}" target="_blank" style="color:${color};text-decoration:none;">${text}</a>`;

/** Official Kandy BTL vertical logo, attached inline (cid) so it shows without loading remote images */
const logo = () => `
  <a href="${SITE_URL}" target="_blank" style="text-decoration:none;display:inline-block;">
    <img src="cid:${LOGO_CID}" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}" alt="Kandy BTL" style="display:block;border:0;outline:none;width:${LOGO_WIDTH}px;height:${LOGO_HEIGHT}px;color:${C.chalk};font-family:${FONT_DISPLAY};font-size:20px;font-weight:700;letter-spacing:4px;">
  </a>`;

const footer = (note) => `
  <tr>
    <td style="padding:32px 40px 8px;">
      <div style="height:1px;line-height:1px;font-size:0;background:${C.line};">&nbsp;</div>
    </td>
  </tr>
  <tr>
    <td style="padding:16px 40px 40px;font-family:${FONT_BODY};font-size:13px;line-height:21px;color:${C.concrete};">
      <p style="margin:0 0 6px;font-family:${FONT_DISPLAY};font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${C.chalk};">${escapeHtml(BRAND.tagline)}</p>
      <p style="margin:0 0 14px;">Kandy BTL (Pvt) Ltd &middot; ${escapeHtml(HQ.address)}, ${escapeHtml(HQ.city)}</p>
      <p style="margin:0 0 14px;">
        ${link(PHONE_HREF, escapeHtml(BRAND.phone), C.soft)} &nbsp;&middot;&nbsp;
        ${link(`mailto:${BRAND.email.general}`, escapeHtml(BRAND.email.general), C.soft)} &nbsp;&middot;&nbsp;
        ${link(SITE_URL, 'kandybtl.lk', C.soft)}
      </p>
      <p style="margin:0 0 14px;">
        ${link(BRAND.social.facebook, 'Facebook', C.brandLight)} &nbsp;&nbsp;
        ${link(BRAND.social.instagram, 'Instagram', C.brandLight)} &nbsp;&nbsp;
        ${link(BRAND.social.linkedin, 'LinkedIn', C.brandLight)}
      </p>
      ${note ? `<p style="margin:0;font-size:12px;line-height:18px;color:#5E5E66;">${note}</p>` : ''}
    </td>
  </tr>`;

const layout = ({ title, preheader, body, footerNote }) => `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>${escapeHtml(title)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  <style>
    :root { color-scheme: dark; supported-color-schemes: dark; }
    body { margin:0; padding:0; }
    a { color:${C.brandLight}; }
    @media (max-width:620px) {
      .container { width:100% !important; }
      .px { padding-left:24px !important; padding-right:24px !important; }
      .h1 h1 { font-size:28px !important; line-height:30px !important; }
      .card { max-width:100% !important; margin-right:0 !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:${C.vanta};" bgcolor="${C.vanta}">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.vanta}" style="background:${C.vanta};">
    <tr>
      <td align="center" style="padding:32px 12px;">
        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">
          <tr>
            <td class="px" align="center" style="padding:8px 40px 32px;">${logo()}</td>
          </tr>
          <tr>
            <td bgcolor="${C.asphalt}" style="background:${C.asphalt};border:1px solid ${C.line};border-top:3px solid ${C.brand};">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${body}
              </table>
            </td>
          </tr>
          ${footer(footerNote)}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

const section = (html, padding = '0 40px 32px') =>
  `<tr><td class="px" style="padding:${padding};">${html}</td></tr>`;

const formatDate = (date) => {
  try {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', dateStyle: 'medium', timeStyle: 'short' }).format(date) + ' (Sri Lanka)';
  } catch {
    return date.toISOString();
  }
};

// ─── 1. Notification to the Kandy BTL team ───

export const teamNotification = ({ name, email, company, message, date = new Date() }) => {
  const first = greetingName(name);
  const subject = `New website enquiry from ${name}${company ? ` (${company})` : ''}`.replace(/[\r\n]+/g, ' ');
  const replyHref = `mailto:${email}?subject=${encodeURIComponent(`Re: Your enquiry to Kandy BTL`)}`;
  const received = formatDate(date);

  const body = [
    section(
      eyebrow('New Website Enquiry') +
        `<div class="h1">${heading(escapeHtml(name))}</div>` +
        (company ? `<p style="margin:10px 0 0;font-family:${FONT_BODY};font-size:15px;line-height:22px;color:${C.concrete};">${escapeHtml(company)}</p>` : ''),
      '40px 40px 28px'
    ),
    section(`
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${C.line};">
        ${detailRow('Name', escapeHtml(name))}
        ${detailRow('Email', link(`mailto:${email}`, escapeHtml(email), C.brandLight))}
        ${detailRow('Company', escapeHtml(company || '—'))}
        ${detailRow('Received', escapeHtml(received), true)}
      </table>`),
    section(
      eyebrow('Message') +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td bgcolor="${C.vanta}" style="background:${C.vanta};border-left:3px solid ${C.brand};padding:20px 22px;font-family:${FONT_BODY};font-size:15px;line-height:24px;color:${C.chalk};">${nl2br(message)}</td>
          </tr>
        </table>`
    ),
    section(
      button(replyHref, `Reply to ${escapeHtml(first)}`) +
        paragraph(`Or simply hit <strong style="color:${C.chalk};">Reply</strong> — this email is set to answer ${escapeHtml(first)} directly.`, { color: C.concrete, margin: '12px 0 0' }),
      '0 40px 40px'
    ),
  ].join('');

  const html = layout({
    title: subject,
    preheader: `${name}${company ? ` from ${company}` : ''}: ${message.slice(0, 120)}`,
    body,
    footerNote: `Sent from the contact form on ${SITE_URL.replace(/^https?:\/\//, '')}.`,
  });

  const text = [
    'NEW WEBSITE ENQUIRY',
    '',
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Company:  ${company || '-'}`,
    `Received: ${received}`,
    '',
    'Message:',
    message,
    '',
    `Reply to this email to answer ${first} directly.`,
  ].join('\n');

  return { subject, html, text };
};

// ─── 2. Confirmation to the visitor ───
// Deliberately does not echo the visitor's message: the form can be filled in with
// anyone's address, so the auto-reply must not be usable to send arbitrary text.

export const visitorConfirmation = ({ name }) => {
  const first = greetingName(name);
  const subject = 'We received your message — Kandy BTL';

  // Fluid cards: three across on desktop, wrapping onto their own lines on phones (no media query needed)
  const contactCard = (label, valueHtml) => `
    <div class="card" style="display:inline-block;vertical-align:top;width:100%;max-width:164px;margin:0 6px 8px 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td bgcolor="${C.vanta}" style="background:${C.vanta};border:1px solid ${C.line};padding:16px;">
            <p style="margin:0 0 8px;font-family:${FONT_BODY};font-size:11px;line-height:16px;letter-spacing:2px;text-transform:uppercase;color:${C.brandLight};">${label}</p>
            <p style="margin:0;font-family:${FONT_BODY};font-size:14px;line-height:20px;color:${C.chalk};word-break:break-word;">${valueHtml}</p>
          </td>
        </tr>
      </table>
    </div>`;

  const body = [
    section(
      eyebrow('Message Received') + `<div class="h1">${heading(`Thank you,<br>${escapeHtml(first)}`)}</div>`,
      '40px 40px 24px'
    ),
    section(
      paragraph('Thanks for getting in touch with Kandy BTL. Your enquiry has reached our team and we’ll get back to you as soon as possible during office hours.') +
        paragraph('If you have a brief, site photos or campaign dates to share, just reply to this email — it comes straight to us.', { margin: '0' })
    ),
    section(`
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${C.line};border-bottom:1px solid ${C.line};">
        ${detailRow('Office Hours', `${escapeHtml(BRAND.hours.weekday)}<br><span style="color:${C.concrete};">${escapeHtml(BRAND.hours.weekend)}</span>`, true)}
      </table>`),
    section(
      eyebrow('Need us sooner?') +
        `<div style="font-size:0;line-height:0;">${
          contactCard('Phone', link(PHONE_HREF, escapeHtml(BRAND.phone))) +
          contactCard('WhatsApp', link(WHATSAPP_HREF, 'Chat with us')) +
          contactCard('Email', link(`mailto:${BRAND.email.general}`, escapeHtml(BRAND.email.general)))
        }</div>`,
      '0 34px 24px 40px'
    ),
    section(button(SITE_URL, 'Explore Kandy BTL') + button(WHATSAPP_HREF, 'WhatsApp Us', { solid: false }), '0 40px 40px'),
  ].join('');

  const html = layout({
    title: subject,
    preheader: `Thanks ${first} — our team has your message and will be in touch soon.`,
    body,
    footerNote: 'You’re receiving this because this email address was used on the contact form at kandybtl.lk. If that wasn’t you, you can ignore this email.',
  });

  const text = [
    `Thank you, ${first}`,
    '',
    'Thanks for getting in touch with Kandy BTL. Your enquiry has reached our team and we’ll get back to you as soon as possible during office hours.',
    'If you have a brief, site photos or campaign dates to share, just reply to this email.',
    '',
    `Office hours: ${BRAND.hours.weekday} / ${BRAND.hours.weekend}`,
    '',
    'Need us sooner?',
    `Phone:    ${BRAND.phone}`,
    `WhatsApp: ${WHATSAPP_HREF}`,
    `Email:    ${BRAND.email.general}`,
    '',
    `Kandy BTL (Pvt) Ltd · ${HQ.address}, ${HQ.city}`,
    SITE_URL,
  ].join('\n');

  return { subject, html, text };
};
