// Structured-data (JSON-LD) builders. BaseLayout adds '@context'; pass the
// results in its `schema` prop. Only describe what is visibly on the page —
// Google ignores (or penalises) markup that doesn't match the content.
import { site } from '../site';

const abs = (path: string) => new URL(path, site.url).href;

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: abs(t.path),
  })),
});

const provider = { '@type': 'Person', name: site.name, url: site.url };

export const serviceSchema = (o: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  /** Lowest price, digits only, in USD */
  priceFrom?: string;
}) => ({
  '@type': 'Service',
  name: o.name,
  description: o.description,
  url: abs(o.path),
  serviceType: o.serviceType,
  provider,
  areaServed: ['AU', 'GB', 'US'],
  ...(o.priceFrom && {
    offers: { '@type': 'Offer', price: o.priceFrom, priceCurrency: 'USD', url: abs(o.path) },
  }),
});

export const toolSchema = (o: { name: string; description: string; path: string }) => ({
  '@type': 'WebApplication',
  name: o.name,
  description: o.description,
  url: abs(o.path),
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any (runs in the browser)',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: provider,
});
