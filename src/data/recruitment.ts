// ---------------------------------------------------------------------------
// Recruitment-agency offer. Home, /recruitment-agencies/ and /about/ read from
// here, so the FAQ, packages, offer and proof never drift apart between pages.
//
// HONESTY RULES — read before editing.
// - There are no recruitment-agency clients yet. No testimonials, logos, client
//   counts or recruitment results anywhere in this file. Say so plainly where asked.
// - Every recruitment dashboard or screenshot is labelled "Sample data".
// - The proof figures are real, but come from other pipelines (migration
//   consultancy, manufacturing). Say so wherever they appear.
// - ATS tools are named only as data sources, never as partners or integrations.
// ---------------------------------------------------------------------------

/** Marks anything Hafsa still has to supply. Visible on purpose, so it cannot ship unnoticed. */
export const TBC = '[HAFSA TO CONFIRM]';

// Set to the live recruitment demo once it is hosted. While null, "sample
// dashboard" links go to the screenshots on /recruitment-agencies/.
export const DEMO_URL: string | null = null;
export const demoHref = DEMO_URL ?? '/recruitment-agencies/#demo';

/** Delivery promise for the Starter dashboard, counted from receiving the export. */
export const DELIVERY = '5 working days';

export const founding = {
  spots: 3,
  discount: '25%',
  headline: 'Founding-client offer: 3 agencies, 25% off',
  text: "I'm taking on my first 3 recruitment agencies at 25% off the package prices. If the dashboard numbers don't reconcile with what you already know, you don't pay.",
};

// Hero stats row: four facts a visitor sees before scrolling. Every figure is
// real (from Hafsa's own work); never replace these with invented numbers.
export const proofBar = [
  { big: '5,200+', label: 'Leads tracked from enquiry to outcome', href: '/projects/show-rate-recovery/' },
  { big: '68% → 82%', label: 'Show rate lifted, $0 extra ad spend', href: '/projects/show-rate-recovery/' },
  { big: '1 hr → 14 s', label: 'Recurring report, automated', href: '/projects/report-automation/' },
  { big: 'Since 2022', label: 'Analysing data, BSc Statistics', href: '/about/' },
];

// Before / after, in the owner's terms. Describes the service, not a client result.
export const beforeAfter = {
  before: [
    'Monday morning lost to exporting from the ATS into Excel',
    'Recruiter performance argued about, not measured',
    'Fall-offs discovered after the fee is already lost',
    'Three spreadsheets, three different answers',
  ],
  after: [
    'A Monday report in your inbox at 8am, built automatically',
    'Every recruiter ranked against target, refreshed daily',
    'A stage-by-stage funnel showing exactly where placements leak',
    'One set of numbers the whole team agrees on',
  ],
};

// Each problem answered directly: what it costs, the fix, the outcome.
export const problemFix: {
  thumb: 'sheet' | 'bars' | 'funnel';
  t: string;
  cost: string;
  fix: string;
  outcome: string;
  proof?: { text: string; href: string };
}[] = [
  {
    thumb: 'sheet',
    t: 'Monday reports built by hand',
    cost: 'Someone senior loses half a morning every week, and decisions wait for it.',
    fix: 'An automated weekly report, sent to email, Slack or Teams.',
    outcome: 'The report lands at 8am Monday. Nobody exports anything.',
    proof: { text: 'Proof: 1 hr → 14 s', href: '/projects/report-automation/' },
  },
  {
    thumb: 'bars',
    t: "Recruiter performance you can't see",
    cost: "You can't tell who is carrying the desk until quarter-end.",
    fix: 'An owner dashboard: billings, activity and pipeline for every recruiter.',
    outcome: 'One screen, refreshed daily, every recruiter ranked against target.',
  },
  {
    thumb: 'funnel',
    t: 'Placements leaking from the pipeline',
    cost: 'Each fall-off at offer stage is a lost fee you already did most of the work for.',
    fix: 'A stage-by-stage funnel from CV sent to placement, plus "gone quiet" alerts.',
    outcome: 'You see exactly which stage leaks, and fix that one.',
    proof: { text: 'Proof: 68% → 82%', href: '/projects/show-rate-recovery/' },
  },
];

export const builds: { thumb: 'dashboard' | 'report' | 'alert'; t: string; d: string }[] = [
  {
    thumb: 'dashboard',
    t: 'Owner dashboard',
    d: 'Billings, placements, recruiter performance and pipeline conversion (CV sent → interview → offer → placement) in one live view.',
  },
  {
    thumb: 'report',
    t: 'Automated weekly report',
    d: 'Delivered by email or Slack/Teams every Monday morning. No manual exports, no rebuilding numbers in Excel.',
  },
  {
    thumb: 'alert',
    t: 'Pipeline and follow-up automation',
    d: 'Follow-up reminders, "client gone quiet" alerts, timesheet chasers for contract desks, and database clean-up.',
  },
];

export const metrics = [
  { m: 'Billings per recruiter / desk', w: 'Who is profitable' },
  { m: 'CV sent → interview → offer → placement', w: 'Where placements leak' },
  { m: 'Fill rate and time to fill', w: 'Are you winning the jobs you take on' },
  { m: 'Offer acceptance and fall-offs', w: 'Money lost at the last step' },
  { m: 'Revenue by client', w: 'Which clients are worth the effort' },
  { m: 'Contract margin (contract desks)', w: 'Which contractors and clients earn most' },
];

export const steps = [
  { n: 1, t: 'Reporting check', d: '20-minute call on how you report today.' },
  { n: 2, t: 'Data audit', d: "What's in your ATS and spreadsheets, and what can be trusted." },
  { n: 3, t: 'Build', d: `Dashboard and automations, set up in your own accounts. A starter dashboard is live within ${DELIVERY}.` },
  { n: 4, t: 'Validate', d: 'Numbers checked against what you already know.' },
  { n: 5, t: 'Hand over', d: 'Weekly report running, plus a short walkthrough for your team.' },
];

// Real, measured results — from a migration consultancy and a manufacturer,
// not from recruitment. The `from` line says so on the card. Labels lead with
// what the result meant for the business, not the technical metric.
export const proof = [
  {
    big: '68% → 82%',
    label: 'More booked consultations actually attended, from the same leads and $0 extra ad spend',
    from: 'Migration consultancy pipeline',
    href: '/projects/show-rate-recovery/',
  },
  {
    big: '1 hr → 14 s',
    label: 'A recurring report that now builds itself, with no retyped numbers',
    from: 'Manufacturing operations reporting',
    href: '/projects/report-automation/',
  },
  {
    big: '84%',
    label: 'Conversion of the top-scored 20% of leads, more than double the average, so the team knows who to call first',
    from: 'Migration consultancy pipeline',
    href: '/projects/lead-conversion-model/',
  },
];

export const whyMe = [
  { t: 'Numbers you can act on', d: 'I check every figure against what you already know before you see it. If a number can\'t be trusted yet, I tell you.' },
  { t: "I've solved your problem in another industry", d: 'Thousands of people tracked from first enquiry to final outcome at an Australian consultancy: the same shape as CV sent to placement.' },
  { t: 'Live in days, not months', d: `A starter dashboard is live within ${DELIVERY} of receiving your ATS export.` },
];

// "Works with data from" strip. Plain text, never logos: these are data
// sources, not partners or integrations.
export const dataSources = ['JobAdder', 'Bullhorn', 'Vincere', 'Recruit CRM', 'Loxo', 'Excel', 'Google Sheets', 'Any CSV export'];

// The three ways an owner can get these numbers today. General, factual
// differences only; no claims about any named product.
export const compareOptions = {
  cols: ['Rebuilt in Excel', 'Standard ATS reports', 'Owner dashboard'],
  rows: [
    ['Time each week', 'Hours of exporting and pasting', 'Minutes, if someone runs them', 'None: it refreshes itself'],
    ['Billings per recruiter', 'If someone builds it', 'Varies by ATS', 'Yes, against target'],
    ['CV sent → placement funnel', 'Rarely kept up', 'Partly, stage by stage', 'Yes, by recruiter and client'],
    ['One set of numbers everyone trusts', 'Each version differs', 'Depends who ran it', 'Yes, checked against yours'],
    ['Monday report in your inbox', 'No', 'No', 'Yes, automatically'],
    ['Cost', 'Senior staff time', 'Included in your ATS', 'From US$600, one-off'],
  ],
};

/** Shown near the CTA, where owners hesitate about data access. */
export const countsNotCvs = {
  t: 'Counts, not CVs',
  d: 'I work inside your own accounts with stages, dates and fee values. Candidate documents and personal details stay where they are.',
};

export const faq = [
  {
    q: 'Do you need access to candidate CVs?',
    a: 'No. Counts, stages, dates and fee values are enough. On the free check I can tell you exactly which fields I would need from your ATS.',
  },
  {
    q: 'Which ATS do you work with?',
    a: 'Any that can export to CSV or has an API. That covers data from tools like JobAdder, Bullhorn, Vincere, Recruit CRM and Loxo, via exports or API. Bring an export to the free check and I\'ll show you what it can answer.',
  },
  {
    q: 'Where does the dashboard live?',
    a: 'A private link, or inside tools you already use. We can pick the right option on the free check.',
  },
  {
    q: 'How fast is it?',
    a: `A starter dashboard is live within ${DELIVERY} of receiving your export. The free check is where we agree the scope.`,
  },
  {
    q: 'Have you worked with recruitment agencies before?',
    a: "Not yet, and I'd rather say so. My results come from a migration consultancy's people-pipeline and a manufacturer's reporting. That's why the founding-client offer exists: you don't pay unless the numbers reconcile.",
  },
  {
    q: 'Is this a long-term commitment?',
    a: 'No. The dashboard and weekly report are one-off builds that stay yours. Monthly care is optional. The free check is where we work out which you actually need.',
  },
  {
    q: 'What time zones do you cover?',
    a: 'I\'m based in Lahore (UTC+5), which overlaps with the UK afternoon and the Australian morning. US calls are in the evening, by arrangement, so the free check fits your day wherever you are.',
  },
  {
    q: 'What does it cost?',
    a: 'From US$600, fixed price. No hourly billing. We\'ll scope it on the free check.',
    href: '/recruitment-agencies/#pricing',
  },
];

export const packages = [
  {
    t: 'Free reporting check',
    price: 'Free',
    note: '20 minutes, no obligation',
    d: 'A short call on how you report today. You leave knowing where your numbers are weakest, whether or not we work together.',
  },
  {
    t: 'Starter dashboard',
    price: 'From US$600',
    note: 'one-off',
    d: `One live owner dashboard built from your ATS export: billings, placements, recruiter performance and pipeline conversion. Live within ${DELIVERY}.`,
  },
  {
    t: 'Dashboard + automated weekly report',
    price: 'From US$1,200',
    note: 'one-off',
    d: 'The owner dashboard, plus a report that lands in your inbox or Slack/Teams every Monday without anyone exporting anything.',
    featured: true,
  },
  {
    t: 'Monthly care',
    price: 'US$150',
    note: 'per month',
    d: 'Updates, fixes and a monthly insights note on what changed in your numbers and what it means.',
  },
];

export const privacy = [
  { t: 'Works in your accounts', d: 'Everything is built inside tools you own. Nothing is copied to a system of mine.' },
  { t: 'Counts, not CVs', d: 'Stages, dates and fee values only. Candidate documents and personal details are not needed.' },
  { t: 'NDA on request', d: 'Happy to sign yours before you share anything.' },
  { t: 'Data stays in your tools', d: 'When the work ends, the dashboard and the data stay with you.' },
];

// Screenshots of the Harbour Talent demo (fictional agency, sample data).
export const demoShots = [
  { src: '/demo/harbour-overview.webp', alt: 'Owner dashboard overview: billings, placements, fill rate, monthly billings vs target and plain-English insights', caption: 'Overview: billings against target, placements, fill rate and what the numbers say.' },
  { src: '/demo/harbour-recruiters.webp', alt: 'Recruiter view: billings as a percentage of target and activity versus conversion', caption: 'Recruiters: who is on target, and who is busy but not converting.' },
  { src: '/demo/harbour-pipeline.webp', alt: 'Pipeline view: candidate funnel from pre-screen to placement and placement rate by source', caption: 'Pipeline: where candidates drop out, stage by stage.' },
  { src: '/demo/harbour-monday-summary.webp', alt: 'Automated Monday summary listing billings, placements, pipeline and what needs attention', caption: 'Monday summary: the report that lands in your inbox every week.' },
];
