// ---------------------------------------------------------------------------
// Central config. Everything on the site reads from this one file.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Hafsa Saleh',
  shortName: 'Hafsa Saleh',
  domain: 'hafsasaleh.tech',
  url: 'https://hafsasaleh.tech',

  role: 'Revenue & Attribution Reporting',

  // Every "Book a free attribution check" button points here.
  booking: 'https://calendly.com/hafsa-saleh1821/30min',

  // Your positioning statement — the most important sentence on the site.
  tagline:
    'I build the tracking, data pipelines and reporting that connect leads, bookings and client outcomes to ad spend and channels, so owners can see which sources produce paying revenue.',

  // Used for SEO meta descriptions and social sharing previews
  description:
    'I build the tracking, data pipelines and dashboards that connect leads, bookings and paid clients to ad spend, so you can see which channels produce revenue. Fixed prices in A$.',

  // TODO: swap to hello@hafsasaleh.tech once you set up domain email (Zoho is free).
  email: 'hafsa.saleh1821@gmail.com',

  // Phone deliberately omitted — a public number on a personal site attracts spam.
  // People who need it will get it from your CV.

  // Set any of these to '' to hide the link.
  socials: {
    github: 'https://github.com/HafsaAnalyst',
    linkedin: 'https://www.linkedin.com/in/hafsa-saleh-027924216/',
    upwork: 'https://www.upwork.com/freelancers/~01b9511023176f2c8b',
    fiverr: 'https://www.fiverr.com/s/ZoB5Ljm',
    x: '',
    kaggle: '',
    scholar: '',
  },

  // International format, digits only, for wa.me links.
  whatsapp: '923044762001',

  location: 'Lahore, Pakistan',
};

// The booking button lives in the header, so Contact is not repeated here.
// The site serves one niche: revenue & attribution reporting. Case studies are
// reachable from the proof cards, not from the nav.
export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/packages/', label: 'Packages' },
  { href: '/contact/', label: 'Contact' },
];

export const moreNav = [
  { href: '/packages/#pricing', label: 'Packages' },
  { href: '/contact/', label: 'Contact' },
];
