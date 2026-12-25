// Fixed-price services, taken from Hafsa's Upwork Project Catalog
// (catalog-section.html). Wording, prices and tiers match the Upwork listings;
// when a listing changes there, change it here too. Tier cells: 'yes' = included,
// 'no' = not included, anything else is shown as written.
export interface Service {
  slug: string;
  thumb: 'sheet' | 'bars' | 'funnel' | 'dashboard' | 'report' | 'alert';
  title: string;
  from: string;
  delivery: string;
  intro: string[];
  listTitle: string;
  bullets: string[];
  outro: string[];
  tiers: string[][];
  upwork: string;
}

export const services: Service[] = [
  {
    "slug": "ai-data-connector",
    "thumb": "report",
    "title": "Custom API connector linking GA4, Meta Ads and GoHighLevel to Claude AI",
    "from": "From US$149",
    "delivery": "4 days delivery",
    "intro": [
      "Ask Claude or ChatGPT \"Which ad brought the most booked calls last week?\" and get an answer from your real data.",
      "I build a custom connector that links your marketing platforms to AI. It pulls data from GA4, Google Search Console, Meta Ads and GoHighLevel through their official APIs, cleans it, and makes it available to Claude (as an MCP server) or ChatGPT."
    ],
    "listTitle": "What you get",
    "bullets": [
      "Secure API connections using your own accounts",
      "A clean data layer that joins leads, ad spend and website traffic",
      "Ready-to-use prompts for weekly reports and campaign questions",
      "Optional cloud hosting so it runs without your computer on",
      "Full source code and a setup guide"
    ],
    "outro": [
      "I built my own connector for GA4, Search Console, Meta Ads and GoHighLevel, and use it to feed marketing dashboards and weekly reports.",
      "Built in Python. Other platforms like Google Ads, HubSpot or Shopify can be added."
    ],
    "tiers": [
      [
        "Price",
        "US$149",
        "US$299",
        "US$499"
      ],
      [
        "Delivery",
        "4 days",
        "8 days",
        "14 days"
      ],
      [
        "Revisions",
        "1",
        "2",
        "3"
      ],
      [
        "AI model integration",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Model documentation",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Setup file",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Source code",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Database integration",
        "no",
        "yes",
        "yes"
      ],
      [
        "Prompt engineering",
        "no",
        "yes",
        "yes"
      ],
      [
        "Model deployment",
        "no",
        "no",
        "yes"
      ]
    ],
    "upwork": "https://www.upwork.com/services/product/development-it-a-custom-api-connector-linking-ga4-meta-ads-and-gohighlevel-to-claude-ai-2127070722374601857"
  },
  {
    "slug": "sales-team-performance-report",
    "thumb": "funnel",
    "title": "Sales team performance report for pre-sales, counsellors and call center",
    "from": "From US$149",
    "delivery": "4 days delivery",
    "intro": [
      "Most businesses know how many leads they get. Few know where those leads are lost.",
      "I build a team performance report that follows every client through your sales journey and shows which step is leaking: front desk, call center, counsellor or consultant, or follow-up after the consultation."
    ],
    "listTitle": "What you get",
    "bullets": [
      "Pre-sales and call center activity: calls, response rate, new vs existing leads",
      "Appointments per consultant: booked, showed, no-show, cancelled",
      "Conversion after consultation: paid vs unpaid, by service",
      "Lost-client stages with the reason where it is recorded",
      "Weekly view per team member, without blame, focused on fixes"
    ],
    "outro": [
      "I built this for a migration and education agency to track its pre-sales, counsellor and call teams across GoHighLevel, RingCentral call logs and Google Sheets.",
      "Good fit for agencies, clinics, education consultants, coaches and any service business with a sales or call team."
    ],
    "tiers": [
      [
        "Price",
        "US$149",
        "US$299",
        "US$499"
      ],
      [
        "Delivery",
        "4 days",
        "7 days",
        "12 days"
      ],
      [
        "Revisions",
        "1",
        "2",
        "3"
      ],
      [
        "Graphs / charts",
        "6",
        "12",
        "20"
      ],
      [
        "Variations",
        "1",
        "1",
        "2"
      ],
      [
        "Data source connectivity",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Web embedding",
        "no",
        "yes",
        "yes"
      ],
      [
        "Interactive visuals",
        "no",
        "yes",
        "yes"
      ]
    ],
    "upwork": "https://www.upwork.com/services/product/development-it-a-sales-team-performance-report-for-pre-sales-counsellors-and-call-center-2127069447642874018"
  },
  {
    "slug": "weekly-business-review-dashboard",
    "thumb": "dashboard",
    "title": "Weekly Business Review (WBR) KPI dashboard for your leadership team",
    "from": "From US$149",
    "delivery": "4 days delivery",
    "intro": [
      "Your leadership team should not have to dig through five spreadsheets every Monday to know how the business did last week.",
      "I build a Weekly Business Review (WBR) dashboard that puts your key numbers on one page: leads, bookings, sales, revenue and service delivery, each compared with last week and with your monthly target."
    ],
    "listTitle": "What you get",
    "bullets": [
      "A KPI scorecard: last week vs the week before vs target",
      "Sales and marketing funnel: lead source, booked, showed, paid",
      "Service delivery metrics like turnaround time",
      "Data health checks so the numbers match your CRM",
      "A metric dictionary that explains how every number is calculated"
    ],
    "outro": [
      "I built this for an Australian migration agency handling [result: leads per month] a month, pulling from GoHighLevel, GA4, Meta Ads and Google Sheets. Weekly reporting went from [result: time before] to [result: time after].",
      "Works with Looker Studio or Google Sheets, and with GoHighLevel, HubSpot, GA4, Meta and Google Ads."
    ],
    "tiers": [
      [
        "Price",
        "US$149",
        "US$299",
        "US$499"
      ],
      [
        "Delivery",
        "4 days",
        "7 days",
        "12 days"
      ],
      [
        "Revisions",
        "1",
        "2",
        "3"
      ],
      [
        "Graphs / charts",
        "6",
        "12",
        "20"
      ],
      [
        "Variations",
        "1",
        "1",
        "2"
      ],
      [
        "Data source connectivity",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Web embedding",
        "no",
        "yes",
        "yes"
      ],
      [
        "Interactive visuals",
        "no",
        "yes",
        "yes"
      ]
    ],
    "upwork": "https://www.upwork.com/services/product/development-it-a-weekly-business-review-wbr-kpi-dashboard-for-your-leadership-team-2127067655705037953"
  },
  {
    "slug": "finance-reconciliation-dashboard",
    "thumb": "sheet",
    "title": "Google Sheets finance dashboard with Apps Script data reconciliation",
    "from": "From US$99",
    "delivery": "3 days delivery",
    "intro": [
      "Your bank, invoices and accounting exports never line up, month-end takes days of copy-paste, and you only find overdue invoices when cash is already tight.",
      "I build a Google Sheets finance dashboard with Apps Script automation that does the matching for you and shows where your money is."
    ],
    "listTitle": "What you get",
    "bullets": [
      "Automatic reconciliation: bank vs invoices vs accounting/CRM exports, with mismatches flagged",
      "Cash flow, P&L snapshot and receivables aging (current, 1-30, 31-60, 60+ days)",
      "Overdue accounts list and optional automatic payment reminders",
      "Month-end checklist showing what is reconciled and what is missing",
      "Clear charts and a plain-English 'biggest problem / next step' box"
    ],
    "outro": [
      "I'm a data analyst (BS Statistics) who builds reporting frameworks and reconciliation reports for service businesses, so every number traces back to its source.",
      "Great for bookkeepers, accountants, agencies and small businesses that live in Google Sheets. Everything stays in your Google account."
    ],
    "tiers": [
      [
        "Price",
        "US$99",
        "US$249",
        "US$499"
      ],
      [
        "Delivery",
        "3 days",
        "5 days",
        "8 days"
      ],
      [
        "Revisions",
        "1",
        "2",
        "3"
      ],
      [
        "Graphs / charts",
        "2",
        "6",
        "10"
      ],
      [
        "Variations",
        "1",
        "1",
        "2"
      ],
      [
        "Data source connectivity",
        "no",
        "yes",
        "yes"
      ],
      [
        "Interactive visuals",
        "no",
        "yes",
        "yes"
      ]
    ],
    "upwork": "https://www.upwork.com/services/product/development-it-a-google-sheets-finance-dashboard-with-apps-script-data-reconciliation-2116834858071617769"
  },
  {
    "slug": "ai-lead-follow-up-automation",
    "thumb": "alert",
    "title": "AI workflow automation for lead follow-up and CRM updates with n8n",
    "from": "From US$120",
    "delivery": "3 days delivery",
    "intro": [
      "Leads wait hours for a reply, your team copies data between tools, and follow-ups get forgotten. Every manual step costs you booked calls.",
      "I build AI workflow automations with n8n, Zapier or Make plus ChatGPT/Claude that do this work for you, with a human check where it matters."
    ],
    "listTitle": "Popular automations",
    "bullets": [
      "New lead > AI scores and tags it > CRM updated > instant personalised reply",
      "Missed call or no-show > AI follow-up by email/SMS > task for your team",
      "Inbox or form triage > AI summary > Slack alert and Google Sheets log",
      "Weekly report: AI pulls your numbers and writes a plain-English summary"
    ],
    "outro": [
      "Every build includes error handling, a test run with your real data, and a short Loom walkthrough. The Advanced tier adds an ROI dashboard showing runs, failures and hours saved.",
      "I'm a data analyst who works with GoHighLevel, CRMs, Google Sheets and APIs every day, so the data your automation touches stays clean and trackable.",
      "Works with GoHighLevel, HubSpot, Gmail, Slack, Google Sheets, Airtable, Calendly and most tools with an API."
    ],
    "tiers": [
      [
        "Price",
        "US$120",
        "US$350",
        "US$750"
      ],
      [
        "Delivery",
        "3 days",
        "5 days",
        "8 days"
      ],
      [
        "Revisions",
        "1",
        "2",
        "3"
      ],
      [
        "AI model integration",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Prompt engineering",
        "yes",
        "yes",
        "yes"
      ],
      [
        "Database integration",
        "no",
        "yes",
        "yes"
      ],
      [
        "Model deployment",
        "no",
        "yes",
        "yes"
      ],
      [
        "Model documentation",
        "no",
        "yes",
        "yes"
      ],
      [
        "Model monitoring",
        "no",
        "no",
        "yes"
      ],
      [
        "Source code",
        "no",
        "no",
        "yes"
      ]
    ],
    "upwork": "https://www.upwork.com/services/product/development-it-an-ai-workflow-automation-for-lead-follow-up-and-crm-updates-with-n8n-2116833240194795182"
  },
  {
    "slug": "lead-tracking-dashboard",
    "thumb": "bars",
    "title": "GoHighLevel + GA4 + Meta Ads lead tracking dashboard in Looker Studio",
    "from": "From US$99",
    "delivery": "3 days delivery",
    "intro": [
      "GoHighLevel says one thing, GA4 says another, and Meta Ads takes credit for everything. You can't see which campaign books appointments, so ad budget gets wasted.",
      "I build one lead tracking dashboard in Looker Studio that connects GoHighLevel (GHL) pipelines, GA4, Meta Ads, Google Ads and Search Console. You see the full funnel: lead source > pipeline stage > booked call > won client."
    ],
    "listTitle": "What you get",
    "bullets": [
      "Leads, cost per lead (CPL), cost per booked call and ROAS by channel and campaign",
      "Funnel conversion rates and where leads drop off",
      "UTM and conversion tracking checks so GHL, GA4 and ads match",
      "Date, source and campaign filters",
      "Plain-English 'biggest problem / next step' notes"
    ],
    "outro": [
      "Proof: I built this for an agency spending [result: monthly ad spend] on ads. [result: leads] leads and [result: appointments] appointments attributed, CPL [result], cost per appointment [result], weekly reporting cut from [result: time before] to [result: time after].",
      "For agencies, coaches, clinics, real estate and other service businesses on GoHighLevel."
    ],
    "tiers": [
      [
        "Price",
        "US$99",
        "US$299",
        "US$599"
      ],
      [
        "Delivery",
        "3 days",
        "5 days",
        "7 days"
      ],
      [
        "Optimization ideas",
        "2",
        "4",
        "6"
      ],
      [
        "Traffic report",
        "no",
        "yes",
        "yes"
      ]
    ],
    "upwork": "https://www.upwork.com/services/product/marketing-a-gohighlevel-ga4-meta-ads-lead-tracking-dashboard-in-looker-studio-2060850543956198017"
  }
];

// Screenshots in /public/services/<slug>-<n>.webp, from the Upwork catalog images.
// Only demo builds (sample data) are used. The lead-tracking screenshots that show
// real client data (The Migration's site URLs and traffic) are left out until the
// client gives permission.
const imageCount: Record<string, number> = {
  'ai-data-connector': 1,
  'sales-team-performance-report': 1,
  'weekly-business-review-dashboard': 1,
  'finance-reconciliation-dashboard': 3,
  'ai-lead-follow-up-automation': 2,
  'lead-tracking-dashboard': 2,
};

export const imagesFor = (s: Service) =>
  Array.from({ length: imageCount[s.slug] ?? 0 }, (_, i) => ({
    src: `/services/${s.slug}-${i + 1}.webp`,
    alt: `${s.title}, example screen ${i + 1} (sample data)`,
  }));
