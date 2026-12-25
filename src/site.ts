// ---------------------------------------------------------------------------
// Central config. Everything on the site reads from this one file.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Hafsa Saleh',
  shortName: 'Hafsa Saleh',
  domain: 'hafsasaleh.tech',
  url: 'https://hafsasaleh.tech',

  role: 'Revenue & Attribution Infrastructure',

  // Every "Book a free attribution check" button points here.
  booking: 'https://calendly.com/hafsa-saleh1821/30min',

  tagline:
    'I build revenue and attribution infrastructure for service businesses that run ads and use a CRM, so owners can see which ads bring in paying clients.',

  // Default meta description (pages override it).
  description:
    'Revenue and attribution infrastructure for service businesses that run ads and use a CRM such as GoHighLevel. See which ads bring in paying clients, with interactive models of the work.',

  // TODO: swap to hello@hafsasaleh.tech once you set up domain email (Zoho is free).
  email: 'hafsa.saleh1821@gmail.com',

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

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Models' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
