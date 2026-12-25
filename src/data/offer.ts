// ---------------------------------------------------------------------------
// Revenue & attribution offer. Home, /packages/, /about/ and the offer banner
// read from here, so the FAQ, packages, offer and proof never drift apart.
//
// HONESTY RULES — read before editing.
// - No testimonials, logos, client counts or invented results.
// - Every figure Hafsa has not confirmed stays as a visible [bracketed]
//   placeholder, so it cannot ship unnoticed. Replace, never delete silently.
// - The dashboard screenshots are a fictional agency on sample data. Captions
//   describe what is on screen and say "Sample data".
// - Real clients are not named until they agree to it.
// - Tools (GoHighLevel, GA4, ad platforms) are data sources, never partners.
// ---------------------------------------------------------------------------

/** Marks anything Hafsa still has to supply. Visible on purpose. */
export const TBC = '[A$ price to confirm]';

// Set to a live demo once one is hosted. While null, "sample dashboard" links
// go to the screenshots on the home page.
export const DEMO_URL: string | null = null;
export const demoHref = DEMO_URL ?? '/#demo';

/** Build time for the revenue dashboard, counted from receiving access. */
export const DELIVERY = '[X working days]';

export const founding = {
  spots: '[3]',
  discount: '[25%]',
  headline: 'Founding-client offer: [3] clients, [25%] off',
  text: "My first [3] attribution clients get [25%] off the package prices. If the dashboard doesn't reconcile with your CRM and accounting, you don't pay.",
};

// Hero stats row. Placeholders until Hafsa confirms a real attribution result.
export const proofBar = [
  { big: '[result: X]', label: '[Attribution result, e.g. share of leads now recorded with a source]', href: '/projects/show-rate-recovery/' },
  { big: '[result: X]', label: '[Revenue result, e.g. share of revenue traced to a campaign]', href: '/projects/lead-conversion-model/' },
  { big: 'BSc Statistics', label: 'Hons, University of the Punjab', href: '/about/' },
  { big: '[3] years', label: 'As a data analyst, across marketing, operations and research', href: '/about/' },
];

export const beforeAfter = {
  before: [
    'Exporting from Google Ads, Meta, the CRM and your accounting system each week, then matching rows by hand',
    'Channel totals that add up to more leads than you received',
    'Revenue matched to campaigns from memory, or not at all',
    'Budget moved on conversions the ad platforms report about themselves',
  ],
  after: [
    'One attribution view that refreshes itself from your ad accounts, CRM and revenue records',
    'Every lead counted once, with its source, campaign and stage',
    'Revenue and cost per paid client shown by channel and campaign',
    'Budget moved on clients who actually paid',
  ],
};

export const problemFix: {
  thumb: 'sheet' | 'bars' | 'funnel';
  t: string;
  cost: string;
  fix: string;
  outcome: string;
  proof?: { text: string; href: string };
}[] = [
  {
    thumb: 'bars',
    t: 'Every platform reports a different number',
    cost: 'Google Ads, Meta and GA4 can each count the same lead as their own conversion. Add up the channel totals and you get more leads than you received.',
    fix: 'Count each lead once, in your CRM, with its source recorded when the lead is created.',
    outcome: 'One figure per channel that matches your CRM.',
  },
  {
    thumb: 'sheet',
    t: 'Leads arrive with no source',
    cost: 'Part of your pipeline shows as "unknown" or "direct", so you can\'t credit the campaign that paid for it.',
    fix: 'A UTM naming convention, hidden form fields and CRM source fields, so the source stays attached to every lead.',
    outcome: 'Every new lead records its channel, campaign and landing page.',
  },
  {
    thumb: 'funnel',
    t: "Revenue can't be traced to campaigns",
    cost: "You know what you spent and how many leads came in. You can't see which campaigns produced clients who paid.",
    fix: 'Join payment or invoice records to the lead that produced them.',
    outcome: 'Revenue and cost per paid client, by channel and campaign.',
  },
  {
    thumb: 'sheet',
    t: "CRM stages don't match the report",
    cost: '"Booked" means one thing in the pipeline and another in the spreadsheet, so conversion rates change depending on who built the report.',
    fix: 'Write down what each stage means, map it once, and have every report use that mapping.',
    outcome: 'Conversion rates that mean the same thing every week.',
  },
];

export const builds: { thumb: 'dashboard' | 'report' | 'alert'; t: string; d: string }[] = [
  {
    thumb: 'alert',
    t: 'Tracking audit',
    d: 'Find where sources and stages get lost between the ad click and the paid client.',
  },
  {
    thumb: 'report',
    t: 'Attribution setup',
    d: 'Fix the tracking so every lead carries its source into your CRM.',
  },
  {
    thumb: 'dashboard',
    t: 'Revenue dashboard',
    d: 'Spend, leads, paid clients and revenue by channel, in one view that refreshes itself.',
  },
];

export const metrics = [
  { m: 'Leads by source and campaign, counted once', w: 'Which channels actually bring enquiries' },
  { m: 'Lead → booking → attended → paid client', w: 'Where the pipeline loses people, by channel' },
  { m: 'Cost per lead and cost per paid client', w: 'What each channel really costs you' },
  { m: 'Revenue by channel and campaign', w: 'Which spend produces paying clients' },
  { m: 'Share of leads with no source', w: 'How much of your pipeline you can\'t attribute yet' },
  { m: 'Platform-reported vs CRM conversions', w: 'How far the ad platforms over-count' },
];

export const steps = [
  { n: 1, t: 'Attribution check', d: "A 20-minute call on how leads arrive, where they're recorded, and how you report revenue today." },
  { n: 2, t: 'Data audit', d: 'I trace a sample of leads from ad click to paid outcome across your ad platforms, GA4, CRM and revenue records, and list each point where the source or stage gets lost.' },
  { n: 3, t: 'Build', d: `Tracking fixes, the data pipeline and the dashboard, set up in your own accounts. Live within ${DELIVERY}.` },
  { n: 4, t: 'Validation', d: "I reconcile the dashboard totals against your CRM, ad platforms and accounting before you see them. Any figure that doesn't reconcile is shown with the reason." },
  { n: 5, t: 'Handover', d: 'The weekly report is running, and you get a written list of definitions (what counts as a lead, a booking, a paid client) plus a short walkthrough for your team.' },
];

// Case-study cards. Figures are placeholders until Hafsa confirms them.
export const proof = [
  {
    big: '[result: X]',
    label: 'More booked consultations attended, from the same ad spend',
    from: 'Migration consultancy · show-rate recovery',
    href: '/projects/show-rate-recovery/',
  },
  {
    big: '[result: X]',
    label: 'A recurring report that now builds itself, with no retyped numbers',
    from: 'Migration consultancy · report automation',
    href: '/projects/report-automation/',
  },
  {
    big: '[result: X]',
    label: 'Leads ranked by their chance of becoming paying clients',
    from: 'Migration consultancy · lead-to-revenue modelling',
    href: '/projects/lead-conversion-model/',
  },
];

export const whyMe = [
  { t: 'I check the numbers before you see them', d: "Every dashboard total is reconciled against your CRM, ad platforms and accounting. If a number can't be trusted yet, I tell you which one and why." },
  { t: 'Statistics training', d: "I have a BSc (Hons) in Statistics. I'll tell you when a change in conversion is too small, or the sample too thin, to act on." },
  { t: 'Long, multi-stage journeys are my day job', d: 'I work in migration services, where a lead can take [confirm: typical time] to go from first enquiry through consultation to a paid outcome, and may touch several channels along the way. That is the hardest kind of journey to attribute, and it\'s the one I work with every day.' },
];

// "Works with data from" strip. Plain text, never logos.
export const dataSources = ['GoHighLevel', 'GA4', 'Google Ads', 'Meta Ads', 'Search Console', 'Google Sheets', 'Looker Studio', 'Power BI'];

export const compareOptions = {
  cols: ['Rebuilt in spreadsheets', 'Each platform\'s own reports', 'Attribution dashboard'],
  rows: [
    ['Time each week', 'Hours of exporting and matching', 'Minutes per platform, then reconciling', 'None: it refreshes itself'],
    ['Each lead counted once', 'If someone de-duplicates', 'No: each platform claims its own', 'Yes, from your CRM'],
    ['Revenue by campaign', 'Rarely kept up', 'Only what the platform can see', 'Yes, joined to paid clients'],
    ['One set of numbers everyone trusts', 'Each version differs', 'Each platform differs', 'Yes, checked against your records'],
    ['Weekly report in your inbox', 'No', 'No', 'Yes, automatically'],
    ['Cost', 'Staff time', 'Included in each platform', `From ${'[A$ X]'}, one-off`],
  ],
};

/** Shown near the CTA, where owners hesitate about data access. */
export const countsNotCvs = {
  t: 'Reporting fields, not client files',
  d: "I work with counts, stages, dates, campaign and source fields, and revenue values. I don't need personal client details beyond what reporting requires, such as a record ID to link a lead to its payment.",
};

export const faq = [
  {
    q: 'Which tools and data sources do you work with?',
    a: "GoHighLevel, GA4, Google Ads, Meta Ads, Search Console and Google Sheets, with dashboards in Looker Studio or Power BI. If you use another CRM, bring an export to the free check and I'll tell you what it can answer.",
  },
  {
    q: 'Do you work with GoHighLevel?',
    a: 'Yes. I use it day to day for lead and pipeline tracking. Most of the setup work is source fields, hidden form fields and pipeline stage definitions.',
  },
  {
    q: 'Google Ads and Meta both claim the same lead. Which is right?',
    a: 'Usually neither on its own. Each platform counts conversions by its own rules, so their totals overlap. I count each lead once in your CRM, credit it to the source captured when it arrived, and show the platform-reported figures alongside so you can see the gap.',
  },
  {
    q: 'Which attribution model do you use?',
    a: 'It depends on how long your sales cycle is. By default I show both the first source a lead came from and the last touch before booking. We agree the model on the free check and I write it down, so every report uses the same rule.',
  },
  {
    q: 'What does Search Console add?',
    a: 'It shows which search queries and pages bring visitors from Google. Joined at page level, it shows which organic pages produce leads.',
  },
  {
    q: 'How long does it take?',
    a: `A tracking audit takes [X] working days, attribution setup [X] working days, and a revenue dashboard ${DELIVERY} from when I receive access. The timeline is agreed on the free check before anything starts.`,
  },
  {
    q: 'Where does the dashboard live?',
    a: 'In your own Looker Studio or Power BI account, with data in Google Sheets or [confirm: other storage]. The weekly summary comes by email. You own all of it.',
  },
  {
    q: 'Do you need access to client personal details?',
    a: 'No. Counts, stages, dates, source and campaign fields, and revenue values are enough. A record ID links a lead to its payment.',
  },
  {
    q: 'Do you change my ad campaigns?',
    a: '[confirm] No. I fix tracking and reporting. Campaign changes stay with you or your ads manager.',
  },
  {
    q: 'Is this a long-term commitment?',
    a: 'No. The audit, setup and dashboard are one-off builds that stay yours. Monthly care is optional.',
  },
  {
    q: 'What time zones do you cover?',
    a: "I'm based in Lahore (UTC+5), which overlaps with Australian mornings and UK afternoons. US calls are in my evening, by arrangement.",
  },
  {
    q: 'What does it cost?',
    a: 'From [A$ X], fixed price, in Australian dollars. No hourly billing.',
    href: '/packages/#pricing',
  },
];

export const packages: { t: string; price: string; note: string; d: string; next: string; nextHref?: string; featured?: boolean }[] = [
  {
    t: 'Free attribution check',
    price: 'Free',
    note: '20 minutes',
    d: 'A short call on how your leads, sources and revenue are tracked today. You leave knowing where your attribution is weakest.',
    next: 'Book a free attribution check',
  },
  {
    t: 'Tracking audit',
    price: TBC,
    note: 'one-off',
    d: 'I trace [N] leads end to end and review your UTMs, GA4 events, Google Ads and Meta conversion settings, the hand-off from form to CRM, and your CRM source and stage fields. You get a written report listing each gap, what it affects and how to fix it. Delivered in [X working days].',
    next: 'Start with a tracking audit',
  },
  {
    t: 'Attribution setup',
    price: TBC,
    note: 'one-off',
    d: 'The audit plus the fixes: a UTM naming convention, the source captured on every form and booking, CRM stages defined and mapped, conversion events aligned across GA4 and the ad platforms, and test leads checked end to end.',
    next: 'Book a call to scope your setup',
  },
  {
    t: 'Revenue dashboard + weekly report',
    price: TBC,
    note: 'one-off',
    d: 'Spend → leads → bookings → attended → paid clients → revenue, by channel and campaign, with cost per lead and cost per paid client. Built in Looker Studio or Power BI, with a summary emailed every Monday.',
    next: 'See a sample dashboard',
    nextHref: '/#demo',
    featured: true,
  },
  {
    t: 'Monthly care',
    price: TBC,
    note: 'per month',
    d: 'Tracking checks after site or campaign changes, fixes, and a monthly note on what moved in your numbers.',
    next: 'Add it after any build',
  },
];

export const privacy = [
  { t: 'Works in your accounts', d: 'Everything is built in tools you own: GA4, your CRM, Google Sheets, Looker Studio or Power BI. Nothing is copied to a system of mine.' },
  { t: 'Reporting fields only', d: 'Source, campaign, stage, dates and revenue values. Names, contact details and case documents stay in your CRM.' },
  { t: 'Least access needed', d: 'Read-only access wherever the platform allows it, removed at handover.' },
  { t: 'NDA on request', d: "I'm happy to sign yours before you share anything." },
  { t: 'Yours at handover', d: 'The tracking, dashboard and data stay with you.' },
];

// Screenshots of a fictional agency demo (sample data). Images unchanged;
// captions describe what each view shows.
export const demoShots = [
  { src: '/demo/harbour-overview.webp', alt: 'Sample owner dashboard overview: revenue against monthly target, headline totals and plain-English notes (sample data)', caption: 'Overview: revenue against monthly target, headline totals, and plain-English notes on what changed. Sample data.' },
  { src: '/demo/harbour-recruiters.webp', alt: 'Sample team view: each team member’s revenue against target, and activity plotted against conversion (sample data)', caption: 'Team view: each team member’s revenue against target, and activity plotted against conversion. Sample data.' },
  { src: '/demo/harbour-pipeline.webp', alt: 'Sample pipeline view: drop-off at each stage and conversion rate by source channel (sample data)', caption: 'Pipeline: drop-off at each stage, and conversion rate by source channel. Sample data.' },
  { src: '/demo/harbour-monday-summary.webp', alt: 'Sample automated weekly summary: the week’s totals and what needs attention (sample data)', caption: 'Weekly summary: the week’s totals and what needs attention, sent automatically every Monday. Sample data.' },
];
