import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import pruneCss from './scripts/prune-css.mjs';

const blogUpdatedMap = {
  '/': '2026-12-30',
  '/about/': '2026-12-29',
  '/ai-usage-rights/': '2026-12-29',
  '/blog/': '2026-12-29',
  '/blog/turn-product-photo-into-vertical-video-ad/': '2026-12-26',
  '/blog/ai-customer-enquiry-replies-human-handoff/': '2026-12-26',
  '/blog/one-page-shop-whatsapp-ordering/': '2026-12-26',
  '/blog/what-14-day-mvp-should-include/': '2026-12-26',
  '/blog/how-to-brief-an-ai-video-ad/': '2026-12-26',
  '/blog/whatsapp-lead-bot-vs-manual-replies/': '2026-12-26',
  '/blog/internal-ops-console-what-to-replace-first/': '2026-12-26',
  '/blog/demo-to-production-gap/': '2026-12-26',
  '/blog/ai-pilots-stall-before-production/': '2026-12-29',
  '/blog/saas-sprawl-vs-custom-internal-tool/': '2026-12-29',
  '/blog/saas-ui-color-type-systems/': '2026-12-29',
  '/contact/': '2026-12-29',
  '/cookies/': '2026-12-29',
  '/disclaimer/': '2026-12-29',
  '/refund-policy/': '2026-12-29',
  '/resources/customer-enquiry-handling-with-claude/': '2026-12-29',
  '/resources/one-page-shop-with-claude/': '2026-12-29',
  '/resources/photo-to-ad-with-voiceover/': '2026-12-29',
  '/services/': '2026-12-29',
  '/services/animated-ads/': '2026-12-29',
  '/terms/': '2026-12-29',
  '/work/': '2026-12-29',
};

export default defineConfig({
  site: 'https://smesh.dev',
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  integrations: [
    tailwind(),
    pruneCss(),
    sitemap({
      filter: (page) => {
        if (page.includes('/404')) return false;
        const pathname = new URL(page).pathname;
        const legacyRedirects = new Set([
  '/services/ai-automation-whatsapp-bots/',
  '/blog/10-n8n-automation-workflows-for-founders-2026/',
  '/blog/n8n-automation-ideas-for-founders/',
  '/blog/n8n-ai-powered-email-automation-rag/',
  '/resources/n8n-ai-powered-email-automation-rag/',
  '/resources/supabase-vector-store-kit/',
  '/resources/n8n-whatsapp-order-workflow/',
  '/services/n8n-self-hosted-maintenance/',
  '/projects/marketio/',
  '/about_backup/',
  '/blog/business-website-checklist-pakistan/',
  '/blog/how-i-built-smesh-dev-using-ai-vibe-coding/',
  '/blog/how-whatsapp-automation-helps-local-shops/',
  '/blog/seo-basics-for-service-businesses-2026/',
  '/blog/what-is-ai-support-chatbot-rag/',
  '/cookie-policy/',
  '/demos/ai-support-chatbot/',
  '/demos/booking-dashboard/',
  '/demos/lead-capture-workflow/',
  '/faq/',
  '/portfolio/',
  '/portfolio/agency-website-automation/',
  '/portfolio/ai-support-rag-demo/',
  '/portfolio/booking-dashboard-demo/',
  '/portfolio/pos-inventory-demo/',
  '/portfolio/saas-mvp-dashboard-demo/',
  '/portfolio/sample-portfolio/',
  '/portfolio/whatsapp-order-bot-demo/',
  '/pricing/',
  '/privacy-policy/',
  '/refunds/',
  '/resources/agency-starter-kit/',
  '/resources/offline-pos-sync-guide/',
  '/services/ai-support-chatbots/',
  '/services/appointment-booking/',
  '/services/business-websites/',
  '/services/dashboards-internal-tools/',
  '/services/ecommerce-inventory-automation/',
  '/services/internal-knowledge-base-rag/',
  '/services/lead-to-revenue-automation/',
  '/services/multi-agent-ai-systems/',
  '/services/pos-inventory-systems/',
  '/services/saas-mvp-development/',
  '/services/seo-aio-geo-content/',
  '/services/social-media-lead-automation/',
  '/services/whatsapp-automation/',
  '/services/workflow-automation/',
  '/terms-of-service/',
        ]);
        return !legacyRedirects.has(pathname);
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        item.lastmod = blogUpdatedMap[pathname] ?? '2026-12-26';
        return item;
      },
    }),
  ],
});
