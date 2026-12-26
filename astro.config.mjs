import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const blogUpdatedMap = {
  '/blog/turn-product-photo-into-vertical-video-ad/': '2026-12-26',
  '/blog/ai-customer-enquiry-replies-human-handoff/': '2026-12-26',
  '/blog/one-page-shop-whatsapp-ordering/': '2026-12-26',
  '/blog/what-14-day-mvp-should-include/': '2026-12-26',
  '/blog/how-to-brief-an-ai-video-ad/': '2026-12-26',
  '/blog/whatsapp-lead-bot-vs-manual-replies/': '2026-12-26',
  '/blog/internal-ops-console-what-to-replace-first/': '2026-12-26',
};

export default defineConfig({
  site: 'https://smesh.dev',
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        item.lastmod = blogUpdatedMap[pathname] ?? '2026-12-26';
        return item;
      },
    }),
  ],
});
