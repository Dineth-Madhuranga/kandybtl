// ─── Kandy BTL — Structured Site Content ───
// All data extracted from kandybtl.lk and enriched with operational metrics

export const BRAND = {
  name: 'KandyBTL',
  tagline: 'DRIVING BRAND VISIBILITY',
  heroSubtitle: 'Premier outdoor advertising company offering diverse solutions including railway station ads, roadside hoardings, roundabout branding, and digital strategies across Kandy, Sri Lanka.',
  description: 'Kandy BTL (Pvt) Ltd is the leading outdoor advertising agency in Kandy, Sri Lanka, with a decade-long track record of delivering high-impact BTL campaigns across the Central Province.',
  founding: '2014',
  email: {
    marketing: 'marketing@kandybtl.lk',
    general: 'talk@kandybtl.lk',
  },
  phone: '+94 711225777',
  // WhatsApp: number in international format without "+" or spaces, plus a pre-filled greeting
  whatsapp: {
    number: '94711225777',
    message: "Hi Kandy BTL, I'd like to know more about your outdoor advertising services.",
  },
  hours: {
    weekday: 'Mon – Fri  9:00 — 17:00',
    weekend: 'Sat – Sun  10:00 — 14:00',
  },
  social: {
    facebook: 'https://facebook.com/kandybtl',
    instagram: 'https://instagram.com/kandybtl',
    linkedin: 'https://linkedin.com/company/kandybtl',
  },
};

export const STATS = [
  {
    value: 10,
    suffix: '+',
    label: 'Years of Experience',
    description: 'A decade of undefeated success in outdoor advertising across the Central Province.',
  },
  {
    value: 3278,
    suffix: '+',
    label: 'BTL Projects Completed',
    description: 'From guerrilla marketing to large-scale hoardings — every project engineered for impact.',
  },
  {
    value: 175,
    suffix: '+',
    label: 'Advertising Sites',
    description: 'Premium physical advertising locations spanning the entire Kandy District.',
  },
  {
    value: 95,
    suffix: '%',
    label: 'Population Reach',
    description: 'Near-total coverage across the Kandy District population through strategic placement.',
  },
];

export const SERVICES = [
  {
    id: 'hoardings',
    title: 'Hoardings & Billboards',
    shortTitle: 'Hoardings',
    description: 'Large-format outdoor advertising strategically positioned across high-traffic corridors in Kandy. Our hoarding network covers arterial roads, commercial zones, and key transit points for maximum eyeball capture.',
    features: ['Strategic placement', 'High-traffic corridors', 'Day & night visibility', 'Weather-resistant structures'],
    icon: '⬛',
    video: '/videos/hoardings.mp4',
  },
  {
    id: 'bus-shelters',
    title: 'Smart Bus Shelter Advertising',
    shortTitle: 'Bus Shelters',
    description: 'Interactive digital displays and sustainable design elements at bus shelters across Kandy city. Our smart installations combine advertising with urban utility, featuring solar-powered CCTV and LED systems.',
    features: ['Digital displays', 'Solar-powered systems', 'High dwell time', 'Urban integration'],
    icon: '🚏',
    video: '/videos/bus-shelters.mp4',
  },
  {
    id: 'roundabout',
    title: 'Roundabout Branding',
    shortTitle: 'Roundabouts',
    description: 'High-visibility branding installations at major traffic roundabouts throughout Kandy District. These 360° exposure points guarantee repeated brand impressions from all directional approaches.',
    features: ['360° visibility', 'Repeated impressions', 'Traffic convergence points', 'Landmark positioning'],
    icon: '🔄',
    video: '/videos/roundabout.mp4',
  },
  {
    id: 'activations',
    title: 'Brand Activations',
    shortTitle: 'Activations',
    description: 'On-ground engagement campaigns including street promotions, mall events, exhibitions, and direct customer interaction programs designed to build lasting brand connections.',
    features: ['Street promotions', 'Mall activations', 'Exhibition stalls', 'Direct engagement'],
    icon: '⚡',
    video: '/videos/activations.mp4',
  },
  {
    id: 'guerrilla',
    title: 'Street & Guerrilla Marketing',
    shortTitle: 'Guerrilla',
    description: 'Unconventional, high-impact marketing tactics that break through the noise. Our guerrilla campaigns leverage surprise, creativity, and strategic placement to generate organic buzz and viral reach.',
    features: ['Unconventional tactics', 'High-impact visuals', 'Viral potential', 'Cost-effective reach'],
    icon: '🎯',
    video: '/videos/guerrilla.mp4',
  },
  {
    id: 'events',
    title: 'Sports & Entertainment',
    shortTitle: 'Events',
    description: 'Specialized event-based marketing and sports sponsorship activations. From stadium branding to entertainment venue partnerships, we put your brand at the heart of live experiences.',
    features: ['Stadium branding', 'Event sponsorships', 'Live activations', 'Audience engagement'],
    icon: '🏟️',
    video: '/videos/events.mp4',
  },
];

export const LOCATIONS = [
  {
    name: 'City Office',
    subtitle: 'Headquarters',
    address: '94, Captain\'s Square, Rajapihilla Mw',
    city: 'Kandy 20000, Sri Lanka',
    description: 'Our central command — the nerve center for all campaign planning, client meetings, and strategic operations in the heart of Kandy.',
  },
  {
    name: 'Studio Complex',
    subtitle: 'Production Hub',
    address: 'Pallekele',
    city: 'Kandy, Sri Lanka',
    description: 'State-of-the-art production facility handling design, printing, and fabrication for all outdoor advertising materials.',
  },
  {
    name: 'Activation House',
    subtitle: 'Event Operations',
    address: 'Aniwatthe',
    city: 'Kandy, Sri Lanka',
    description: 'Dedicated space for brand activation planning, props storage, and event logistics coordination.',
  },
  {
    name: 'Workshop 23',
    subtitle: 'Fabrication Unit',
    address: 'Rosita Estate, Nillambe',
    city: 'Kandy, Sri Lanka',
    description: 'Full-scale fabrication workshop where hoarding structures, signage, and installation frameworks are engineered and built.',
  },
];

export const NEWS = [
  {
    id: 1,
    title: 'Solar-Powered CCTV & LED Installations for Urban Safety',
    excerpt: 'Kandy BTL integrates smart city technology with advertising infrastructure, deploying solar-powered CCTV surveillance and energy-efficient LED systems across key urban locations.',
    date: '2025',
    tag: 'INNOVATION',
    image: '/images/news/solar-cctv.webp',
    imageAlt: 'Solar-powered CCTV pole with ESOFT signage installed by Kandy BTL in Kandy city',
  },
  {
    id: 2,
    title: 'Smart Bus Shelter Campaign Launch',
    excerpt: 'Our latest smart bus shelter installations across Kandy city feature interactive digital displays and sustainable design elements, revolutionizing outdoor advertising in the region.',
    date: '2025',
    tag: 'CAMPAIGN',
    image: '/images/news/bus-shelter-bcas.webp',
    imageAlt: 'Illuminated BCAS Campus advertisement on a Kandy BTL bus shelter in Kandy',
  },
  {
    id: 3,
    title: '3,278 BTL Advertising Projects Milestone',
    excerpt: 'A landmark achievement — over three thousand below-the-line advertising projects successfully delivered across the Central Province, solidifying our position as the region\'s most prolific agency.',
    date: '2025',
    tag: 'MILESTONE',
    image: '/images/news/kandy-food-fest.webp',
    imageAlt: 'Kandyan dancers and visitors at the Uber Eats entrance of Kandy Food Fest, a Kandy BTL activation',
  },
];

export const SUSTAINABILITY = {
  projects: 260,
  description: 'Beyond advertising, we are committed to urban development — contributing to city beautification, tree plantation programs, and smart city infrastructure initiatives across the Kandy District.',
  initiatives: ['City Beautification', 'Tree Plantation', 'Smart City Development', 'Solar Infrastructure'],
};

export const NAV_LINKS = [
  { label: 'HOME', path: '/' },
  { label: 'SERVICES', path: '/services' },
  { label: 'ABOUT', path: '/about' },
  { label: 'CONTACT', path: '/contact' },
];
