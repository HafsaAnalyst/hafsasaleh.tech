// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hafsasaleh.tech',
  integrations: [sitemap()],
  redirects: { '/upwork': '/services/', '/recruitment-agencies': '/packages/' },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: true },
  },
});
