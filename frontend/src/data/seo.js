// ─── SEO metadata, one entry per route ───
// Used at runtime by usePageMeta and at build time by scripts/prerender-meta.mjs,
// so keep this file free of imports and browser-only code.

export const SITE_URL = 'https://www.kandybtl.lk';
export const SITE_NAME = 'Kandy BTL';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const PAGE_META = {
  '/': {
    title: 'Kandy BTL | Outdoor Advertising Agency in Kandy, Sri Lanka',
    description:
      'Kandy BTL is a leading outdoor advertising agency in Kandy, Sri Lanka: 175+ hoarding and billboard sites, bus shelter ads, roundabout branding and BTL brand activations.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  '/services': {
    title: 'Outdoor Advertising Services in Kandy | Kandy BTL',
    description:
      'Hoardings and billboards, bus shelter advertising, roundabout branding, brand activations, guerrilla marketing and events across Kandy District and the Central Province.',
    changefreq: 'monthly',
    priority: '0.9',
  },
  '/about': {
    title: 'About Kandy BTL | 10+ Years of Outdoor Advertising in Kandy',
    description:
      'Since 2014, Kandy BTL (Pvt) Ltd has delivered 3,278+ BTL projects across Kandy, with in-house design, printing and fabrication from our Kandy offices and workshops.',
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/contact': {
    title: 'Contact Kandy BTL | Outdoor Advertising in Kandy, Sri Lanka',
    description:
      'Plan your next outdoor campaign in Kandy. Call +94 71 122 5777, email marketing@kandybtl.lk or visit us at 94, Captain\'s Square, Rajapihilla Mawatha, Kandy.',
    changefreq: 'yearly',
    priority: '0.8',
  },
};
