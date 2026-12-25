// ---------------------------------------------------------------------------
// Site content. Every page reads from here, so figures never drift apart.
//
// HONESTY RULES — read before editing.
// - The only published results are the four in `proof`. They are Hafsa's own.
//   Do not add numbers that aren't hers; rewrite the sentence without one.
// - No clients are named. No logos, testimonials or client counts.
// - Every interactive model runs on generated sample data and says so.
// - Prices are in US$. Where no price exists: "Fixed price, agreed before work starts".
// ---------------------------------------------------------------------------

export const NO_PRICE = 'Fixed price, agreed before work starts';

export type ChannelKey = 'meta' | 'google' | 'organic' | 'referral' | 'unknown';
export const CHANNELS: { key: ChannelKey; label: string; paid: boolean }[] = [
  { key: 'meta', label: 'Meta', paid: true },
  { key: 'google', label: 'Google', paid: true },
  { key: 'organic', label: 'Organic', paid: false },
  { key: 'referral', label: 'Referral', paid: false },
  { key: 'unknown', label: 'Source unknown', paid: false },
];

/** Hafsa's real results. The only figures the site may state as outcomes. */
export const proof = [
  { value: 5200, prefix: '', suffix: '+', display: '5,200+', label: 'leads tracked from enquiry to outcome', source: 'Australian consultancy', href: '/projects/ad-to-revenue-attribution/' },
  { from: 68, value: 82, display: '68% → 82%', label: 'show rate, with no extra ad spend', source: 'Australian consultancy', href: '/projects/show-rate-recovery/' },
  { value: 84, suffix: '%', display: '84%', label: 'conversion for the top-scored 20% of leads, more than double the average', source: 'Australian consultancy', href: '/projects/lead-priority-scoring/' },
  { display: '1 hr → 14 s', label: 'recurring report, now automated', source: 'Textile manufacturer', href: '/about/' },
] as const;

export type Model = {
  n: number;
  slug: string;
  name: string;
  title: string;
  question: string; // the owner's problem, in their words
  problem: string;
  costs: string[];
  built: string[];
  tools: string[];
  result: { big: string; text: string; source: string } | null;
  description: string; // meta description
  // First image is shown large and uncropped; the rest in a smaller gallery.
  // Only real dashboard views. Promotional banners and package-tier graphics
  // are not shown (their files stay in /public/services).
  gallery: { src: string; alt: string; caption: string; w: number; h: number }[];
};

export const models: Model[] = [
  {
    n: 1,
    slug: 'ad-to-revenue-attribution',
    name: 'Ad-to-Revenue Attribution',
    title: 'Which ads bring in paying clients?',
    question: 'Meta, GA4 and my CRM all show different numbers',
    problem:
      'Meta, Google and GA4 each count conversions their own way, and your CRM disagrees with all of them. Some leads arrive with no source at all. Nobody can say which channel produced last month’s paying clients.',
    costs: [
      'Budget moves on clicks and form fills instead of paying clients.',
      'Channels that look cheap per lead can be expensive per client.',
      'Revenue from leads with no source can’t be credited to any channel.',
    ],
    built: [
      'A lead tracking dashboard in Looker Studio that joins GoHighLevel pipelines, GA4, Meta Ads, Google Ads and Search Console: lead source, pipeline stage, booked call, won client.',
      'A custom API connector in Python that pulls GA4, Search Console, Meta Ads and GoHighLevel through their official APIs, cleans the data, and makes it available to dashboards, weekly reports and AI assistants.',
      'UTM and conversion tracking checks, so GoHighLevel, GA4 and the ad platforms count the same thing.',
      'A weekly business review page: each number against last week and target, with data health checks against the CRM.',
    ],
    tools: ['GoHighLevel', 'GA4', 'Meta Ads', 'Google Ads', 'Search Console', 'Looker Studio', 'Python', 'Google Sheets'],
    result: { big: '5,200+', text: 'leads tracked from enquiry to outcome.', source: 'Australian consultancy' },
    description:
      'Interactive attribution model: switch between first-touch, last-touch and linear credit and see revenue and cost per paid client by channel. Total revenue stays the same; only the split changes.',
    gallery: [
      { src: '/services/lead-tracking-dashboard-1.webp', alt: 'Growth and attribution dashboard: ad spend, leads, ROAS, revenue, channel efficiency and a lead waterfall', caption: 'Attribution dashboard: spend, leads and revenue by channel, with the lead waterfall.', w: 1336, h: 1002 },
      { src: '/services/lead-tracking-dashboard-2.webp', alt: 'Weekly business review: marketing funnel, channel performance table and financial snapshot', caption: 'Weekly review: funnel, channel performance and the biggest problem this week.', w: 1110, h: 832 },
    ],
  },
  {
    n: 2,
    slug: 'show-rate-recovery',
    name: 'Show-Rate Recovery',
    title: 'We pay for bookings that never show up',
    question: 'We pay for bookings that never show up',
    problem:
      'Every booked consultation was paid for with ad spend. When a third of them don’t show, that spend is lost twice: the lead, and the consultant’s empty slot. Often the outcome isn’t even recorded, so nobody knows the real show rate.',
    costs: [
      'Ad spend on bookings that never turn into a conversation.',
      'Consultant hours held for people who don’t arrive.',
      'Channels judged on bookings, not on consultations that happened.',
    ],
    built: [
      'Outcome tracking in GoHighLevel, so every booked consultation is recorded as attended, no-show or cancelled.',
      'Show rate broken down by channel and by the days between booking and appointment, to find where people drop out.',
      'Follow-up automation: a confirmation step, a reminder, a same-day follow-up for no-shows, and the outcome written back to the CRM.',
      'Workflow automations in n8n with error handling, a test run on real data and a short walkthrough.',
    ],
    tools: ['GoHighLevel', 'n8n', 'Python', 'Google Sheets', 'Looker Studio'],
    result: { big: '68% → 82%', text: 'show rate, with no extra ad spend.', source: 'Australian consultancy' },
    description:
      'Interactive show-rate model: set your bookings, show rate and client value to estimate recovered revenue, and see the follow-up workflow that lifted a show rate from 68% to 82%.',
    gallery: [
      { src: '/services/ai-lead-follow-up-automation-1.webp', alt: 'Lead follow-up workflow diagram: new lead, scoring, CRM update, instant reply, team alert and logging', caption: 'Follow-up workflow: every new lead scored, routed and logged, with a human check.', w: 1400, h: 1050 },
      { src: '/services/ai-lead-follow-up-automation-2.webp', alt: 'Automation control panel: workflows live, successful runs, exceptions and hours saved', caption: 'Automation monitoring: runs, failures and exceptions in one view.', w: 1313, h: 985 },
    ],
  },
  {
    n: 3,
    slug: 'lead-priority-scoring',
    name: 'Lead Priority Scoring',
    title: 'Call the leads most likely to pay, first',
    question: 'My team calls leads in the wrong order',
    problem:
      'Your team works leads in the order they arrive. The leads most likely to pay wait in the same queue as the ones who never will, and some go cold before anyone calls.',
    costs: [
      'Good leads go cold while the team works through the queue.',
      'Hours spent on leads that were never going to convert.',
      'No evidence on which sources bring the leads that pay.',
    ],
    built: [
      'A conversion model that scores each new lead on its chance of becoming a paying client.',
      'A leakage audit: every field checked for whether it exists when a lead is scored. Fields only filled in after a lead converts were removed.',
      'A ranked call list for the team, and conversion by source so budget follows paying clients.',
      'A team performance report that follows each client from first contact through consultation to paid, by team member.',
    ],
    tools: ['Python', 'scikit-learn', 'Pandas', 'GoHighLevel', 'Google Sheets'],
    result: { big: '84%', text: 'conversion for the top-scored 20% of leads, more than double the average.', source: 'Australian consultancy' },
    description:
      'Interactive lead scoring model: choose how many leads your team can call and see how many paying clients a ranked list reaches compared with calling at random.',
    gallery: [
    ],
  },
  {
    n: 4,
    slug: 'revenue-reconciliation',
    name: 'Revenue Reconciliation',
    title: 'Reported revenue doesn’t match the bank',
    question: 'Reported revenue doesn’t match the bank',
    problem:
      'The ad platforms report one revenue figure, your invoices another, and the bank a third. Conversions are counted twice, invoices go unpaid, refunds are missed, and some sales arrive with no platform record at all.',
    costs: [
      'Return on ad spend looks better than the bank account says.',
      'Month-end takes days of matching rows by hand.',
      'Overdue invoices are found after cash is already tight.',
    ],
    built: [
      'A Google Sheets finance dashboard with Apps Script that imports bank, invoice and CRM exports and matches them.',
      'Mismatches flagged in a review tab: amount differs, missing in bank, duplicate entry.',
      'Cash flow, a P&L snapshot and receivables aging (current, 1–30, 31–60, 60+ days).',
      'A month-end checklist showing what is reconciled and what is still missing.',
    ],
    tools: ['Google Sheets', 'Apps Script', 'Bank CSV', 'QuickBooks or Xero exports', 'Stripe'],
    result: null,
    description:
      'Interactive reconciliation model: a waterfall from platform-reported revenue to banked revenue, with the sample records behind every step and a match-rate gauge.',
    gallery: [
      { src: '/services/finance-reconciliation-dashboard-3.webp', alt: 'Bank versus invoice reconciliation table with matched, amount differs, missing in bank and duplicate statuses', caption: 'Reconciliation tab: every bank line matched to an invoice, exceptions listed for review.', w: 1400, h: 1050 },
      { src: '/services/finance-reconciliation-dashboard-1.webp', alt: 'Finance dashboard: cash position, receivables aging, P&L snapshot and month-end close progress', caption: 'Finance dashboard: cash position, receivables aging and month-end close.', w: 1313, h: 985 },
    ],
  },
];

export const modelBySlug = (slug: string) => models.find((m) => m.slug === slug)!;

export const steps = [
  { t: 'Check', d: 'A free 20-minute call. How leads arrive, where they’re recorded, and how you report revenue today.' },
  { t: 'Audit', d: 'I trace sample leads from ad click to payment and list every point where the source or stage is lost.' },
  { t: 'Build', d: 'Tracking fixes, the data pipeline and the dashboard, set up in your own accounts.' },
  { t: 'Validate', d: 'Every total reconciled against your CRM, ad platforms and bank before you see it.' },
  { t: 'Hand over', d: 'The weekly report runs on its own. You get written definitions and a short walkthrough.' },
];

export const TIMELINE = 'Timeline agreed before work starts';
export type Service = {
  t: string; d: string; price: string; delivery: string; href: string;
  badge?: string;
  included?: string[]; // overrides the model's "What I built" list on the services page
  addOns?: { t: string; price: string; delivery: string }[];
};
// One source for every price on the site (homepage, services page, FAQ).
export const services: Service[] = [
  {
    t: 'Tracking audit',
    d: 'A written list of where your sources and stages get lost, and how to fix each one.',
    price: 'US$149',
    delivery: TIMELINE,
    href: '/services/#audit',
    badge: 'Start here',
  },
  {
    t: 'Revenue reconciliation',
    d: 'Platform revenue matched to invoices and the bank, with every gap listed.',
    price: 'From US$450',
    delivery: TIMELINE,
    href: '/projects/revenue-reconciliation/',
  },
  {
    t: 'Show-rate recovery',
    d: 'Outcome tracking plus confirmation, reminder and same-day follow-up automations.',
    price: 'From US$490',
    delivery: TIMELINE,
    href: '/projects/show-rate-recovery/',
  },
  {
    t: 'Ad-to-revenue attribution',
    d: 'One dashboard joining your ad platforms, GA4 and CRM: revenue and cost per paid client by channel.',
    price: 'From US$750',
    delivery: TIMELINE,
    href: '/projects/ad-to-revenue-attribution/',
    included: [
      'A lead tracking dashboard in Looker Studio that joins GoHighLevel pipelines, GA4, Meta Ads, Google Ads and Search Console: lead source, pipeline stage, booked call, won client.',
      'UTM and conversion tracking checks, so GoHighLevel, GA4 and the ad platforms count the same thing.',
      'A weekly business review page: each number against last week and target, with data health checks against the CRM.',
    ],
    addOns: [
      { t: 'Custom API connector: GA4, Meta Ads and GoHighLevel', price: 'From US$450', delivery: TIMELINE },
      { t: 'Weekly business review dashboard for your leadership team', price: 'From US$450', delivery: TIMELINE },
    ],
  },
  {
    t: 'Lead priority scoring',
    d: 'A score for every new lead, so your team calls the most likely buyers first.',
    price: NO_PRICE,
    delivery: TIMELINE,
    href: '/projects/lead-priority-scoring/',
  },
];

export const faq = [
  {
    q: 'Which tools do you work with?',
    a: 'GoHighLevel, GA4, Google Ads, Meta Ads, Search Console and Google Sheets, with dashboards in Looker Studio or Power BI. Other CRMs work if they export to CSV or have an API.',
  },
  {
    q: 'Meta and Google both claim the same lead. Which is right?',
    a: 'Usually neither on its own. Each platform counts conversions by its own rules. I count each lead once in your CRM, credit it to the source captured when it arrived, and show the platform figures alongside so you can see the gap.',
  },
  {
    q: 'Which attribution model do you use?',
    a: 'It depends on how long your sales cycle is. Try first touch, last touch and linear in the live model. We agree one on the free check and write it down, so every report uses the same rule.',
  },
  {
    q: 'Do you need access to client personal details?',
    a: 'No. Counts, stages, dates, source and campaign fields, and revenue values are enough. Names, contact details and documents stay in your CRM.',
  },
  {
    q: 'How long does it take?',
    a: 'Every build gets a timeline agreed on the free check, before any work starts. The tracking audit is the usual first step.',
  },
  {
    q: 'Where does it live, and who owns it?',
    a: 'In your own accounts: Looker Studio, Power BI or Google Sheets. You own the dashboard, the data and the code.',
  },
];
