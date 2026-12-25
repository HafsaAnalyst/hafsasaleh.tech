// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Removed or merged pages. vercel.json returns permanent (308) redirects for
// these on the live site; Astro's redirect pages are a fallback for other hosts.
const redirects = {
    '/recruitment-agencies': '/services/',
    '/packages': '/services/',
    '/upwork': '/services/',
    '/tools/recruitment-funnel-calculator': '/#calculator',
    '/tools': '/#calculator',
    '/services/ai-data-connector': '/projects/ad-to-revenue-attribution/',
    '/services/lead-tracking-dashboard': '/projects/ad-to-revenue-attribution/',
    '/services/weekly-business-review-dashboard': '/projects/ad-to-revenue-attribution/',
    '/services/sales-team-performance-report': '/projects/lead-priority-scoring/',
    '/services/ai-lead-follow-up-automation': '/projects/show-rate-recovery/',
    '/services/finance-reconciliation-dashboard': '/projects/revenue-reconciliation/',
    '/projects/report-automation': '/projects/ad-to-revenue-attribution/',
    '/projects/lead-conversion-model': '/projects/lead-priority-scoring/',
};
const redirected = new Set(Object.keys(redirects).map((p) => p.replace(/\/$/, '')));

export default defineConfig({
  site: 'https://hafsasaleh.tech',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !redirected.has(new URL(page).pathname.replace(/\/$/, '')),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: true },
  },
});
