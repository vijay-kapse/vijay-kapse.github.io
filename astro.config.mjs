import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
export default defineConfig({
  site: 'https://vijay-kapse.github.io',
  integrations: [sitemap({ lastmod: new Date() }), mdx()],
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
