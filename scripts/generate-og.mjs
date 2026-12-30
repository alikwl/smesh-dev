// Generates one branded 1200x630 Open Graph card per public page into public/images/og/.
// Run: node scripts/generate-og.mjs   (uses headless Chrome + the locked brand fonts)
import { chromium } from '/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outDir = path.join(root, 'public/images/og');
fs.mkdirSync(outDir, { recursive: true });

const logoLight = fs.readFileSync(path.join(root, 'public/images/brand/smesh-logo-light.svg'), 'utf8');
const logoDark = logoLight.replace(/#0B1220/g, '#F3E7DC');
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'public/fonts', f)).toString('base64');
const mascotSrc = (m) => 'data:image/webp;base64,' + fs.readFileSync(path.join(root, 'public/images/mascot', `mascot-${m}.webp`)).toString('base64');

// slug, kicker, title (*word* = italic emphasis), theme, mascot pose
export const cards = [
  ['home', 'Independent software & AI studio', 'Software that *ships.* Code you *own.*', 'cream', 'welcome'],
  ['services', 'Services', 'Seven ways to build, launch, and *grow.*', 'navy', 'working'],
  ['services-web-apps-saas', 'Service · Web Apps & SaaS', 'A SaaS product your customers can log into, and your team can *own.*', 'cream', 'working'],
  ['services-ai-products-agents', 'Service · AI Products & Agents', 'AI products grounded in your sources, with checks you can *read.*', 'navy', 'thinking'],
  ['services-ops-consoles-custom-tools', 'Service · Ops Consoles & Custom Tools', 'Internal consoles that replace the *spreadsheet chase.*', 'cream', 'working'],
  ['services-mvp-sprints', 'Service · MVP Sprints', 'A first release with a calendar, not a *mood board.*', 'navy', 'pointing'],
  ['services-animated-ads', 'Service · Animated Ads & Carousels', 'Animated ad carousels *built to boost.*', 'navy', 'pointing'],
  ['services-video-creation', 'Service · Video Creation', 'Short product and brand videos, scripted around *one offer.*', 'cream', 'pointing'],
  ['services-auto-lead-handling', 'Service · Auto Lead Handling', 'Every enquiry captured, qualified, and *summarised* for you.', 'navy', 'working'],
  ['services-ai-enquiry-assistant', 'Service · AI Enquiry Assistant', 'An AI enquiry assistant that keeps enquiries *moving.*', 'cream', 'welcome'],
  ['services-vibe-code-rescue', 'Fixed-price fix · Vibe-Code Rescue', 'Your AI-built app is stuck in bug loops. *Get it unstuck.*', 'cream', 'working'],
  ['services-stripe-webhook-fix', 'Fixed-price fix · Stripe Webhook & Billing', 'Stripe says paid, but your app *disagrees.*', 'navy', 'thinking'],
  ['services-mcp-server-setup', 'Fixed-price fix · Custom MCP Server Setup', 'Connect Claude or ChatGPT to your data, *safely.*', 'cream', 'pointing'],
  ['services-ai-site-indexing-fix', 'Fixed-price fix · Google Indexing Fix', 'Your AI-built site is live, but Google *cannot see it.*', 'navy', 'thinking'],
  ['services-email-deliverability-fix', 'Fixed-price fix · Email & DNS', 'Your emails land in spam. *Fix the DNS.*', 'cream', 'working'],
  ['work', 'Work · Concept samples', 'Showcases that explain the system, not a *slogan.*', 'navy', 'pointing'],
  ['demos', 'Demos · Concept samples', 'See the work *move.*', 'cream', 'celebrating'],
  ['process', 'Process', 'How a Smesh.dev project goes from brief to *handoff.*', 'navy', 'pointing'],
  ['about', 'About · Haider Ali', 'Haider Ali builds the product *himself.*', 'cream', 'welcome'],
  ['contact', 'Contact', 'Tell me what you want *built.*', 'navy', 'welcome'],
  ['resources', 'Resources', 'AI walkthroughs, prompt packs, and *ad samples.*', 'cream', 'thinking'],
  ['resources-photo-to-ad-with-voiceover', 'Walkthrough 01 · Gemini & Google AI Studio', 'Photo-to-ad with *voiceover.*', 'navy', 'pointing'],
  ['resources-customer-enquiry-handling-with-claude', 'Walkthrough 02 · Claude', 'Customer enquiry handling with *Claude.*', 'cream', 'thinking'],
  ['resources-one-page-shop-with-claude', 'Walkthrough 03 · Claude', 'No-code one-page shop site with *Claude.*', 'navy', 'working'],
  ['blog', 'Blog · 10 published guides', 'Practical notes on *shipping real products.*', 'cream', 'thinking'],
  ['blog-turn-product-photo-into-vertical-video-ad', 'Blog · Video & Ads', 'One product photo, *four tight scenes.*', 'navy', 'pointing'],
  ['blog-ai-customer-enquiry-replies-human-handoff', 'Blog · AI Systems', 'Grounded replies. *Clear human handoffs.*', 'cream', 'thinking'],
  ['blog-one-page-shop-whatsapp-ordering', 'Blog · Web Apps', 'Start fast on *one clear page.*', 'navy', 'working'],
  ['blog-what-14-day-mvp-should-include', 'Blog · MVP Sprints', 'One real workflow. *Zero bloat.*', 'cream', 'pointing'],
  ['blog-how-to-brief-an-ai-video-ad', 'Blog · Video & Ads', 'Sharp brief in. *Brand-safe ad out.*', 'navy', 'celebrating'],
  ['blog-whatsapp-lead-bot-vs-manual-replies', 'Blog · WhatsApp & Leads', 'Bot for repeats. *Human for nuance.*', 'cream', 'welcome'],
  ['blog-internal-ops-console-what-to-replace-first', 'Blog · Internal Tools', 'Replace *one painful handoff* first.', 'navy', 'working'],
  ['blog-demo-to-production-gap', 'Blog · MVP Sprints', 'Demo works. *Five checks before launch.*', 'cream', 'pointing'],
  ['blog-ai-pilots-stall-before-production', 'Blog · AI Systems', 'AI pilots stall. *Ship them with 4 primitives.*', 'navy', 'thinking'],
  ["blog-saas-sprawl-vs-custom-internal-tool", "Blog · Internal Tools", "SaaS sprawl? *Replace the glue.*", "navy", "working"],
  ["blog-saas-ui-color-type-systems", "Blog · Web Apps & SaaS", "Your SaaS UI isn't bad. Your *colors* are.", "cream", "pointing"],
  ['privacy', 'Legal & trust', 'Privacy *Policy.*', 'navy', null],
  ['terms', 'Legal & trust', 'Terms of *Service.*', 'cream', null],
  ['cookies', 'Legal & trust', 'Cookie *Policy.*', 'navy', null],
  ['refund-policy', 'Legal & trust', 'Refund & Cancellation *Policy.*', 'cream', null],
  ['ai-usage-rights', 'Legal & trust', 'Content & AI Usage *Rights.*', 'navy', null],
  ['disclaimer', 'Legal & trust', 'Site *Disclaimer.*', 'cream', null],
  ['not-found', 'Error 404', 'This page is not in the *repository.*', 'navy', 'confused'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const emph = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');

function html(slug, kicker, title, theme, mascot) {
  const dark = theme === 'navy';
  const logo = dark ? logoDark : logoLight;
  const plain = title.replace(/\*/g, '');
  const size = plain.length > 62 ? 62 : plain.length > 40 ? 74 : 92;
  const mascotTag = mascot
    ? `<img class="mascot" src="${mascotSrc(mascot)}" alt="">`
    : `<div class="biglogo">${dark ? logoLight : logoDark}</div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:'Playfair Display';src:url('${font('playfair-display-var.woff2')}') format('woff2');font-weight:400 900}
  @font-face{font-family:'Playfair Display';src:url('${font('playfair-display-italic-var.woff2')}') format('woff2');font-weight:400 900;font-style:italic}
  @font-face{font-family:'Plus Jakarta Sans';src:url('${font('plus-jakarta-sans-var.woff2')}') format('woff2');font-weight:200 800}
  @font-face{font-family:'JetBrains Mono';src:url('${font('jetbrains-mono-var.woff2')}') format('woff2');font-weight:100 800}
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:'Plus Jakarta Sans',sans-serif;
    background:${dark ? '#0B1220' : '#F3E7DC'};color:${dark ? '#F3E7DC' : '#0B1220'}}
  .panel{position:absolute;top:0;right:0;width:400px;height:630px;background:${dark ? '#F3E7DC' : '#0B1220'};
    clip-path:polygon(70px 0,100% 0,100% 100%,0 100%)}
  .rule{position:absolute;left:0;top:0;width:14px;height:630px;background:#D91E2A}
  .brand{position:absolute;left:72px;top:52px;display:flex;align-items:center;gap:16px}
  .brand svg{width:64px;height:64px}
  .brand b{font-family:'Playfair Display',serif;font-size:34px;font-weight:700;letter-spacing:-0.01em}
  .brand span{display:block;font-family:'JetBrains Mono',monospace;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:#D91E2A;margin-top:2px}
  .kicker{position:absolute;left:72px;top:196px;font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#D91E2A}
  h1{position:absolute;left:72px;top:236px;width:700px;font-family:'Playfair Display',serif;font-weight:700;font-size:${size}px;line-height:1.04;letter-spacing:-0.015em}
  h1 em{font-style:italic;color:${dark ? '#F3E7DC' : '#D91E2A'}}
  ${dark ? 'h1 em{text-decoration:underline;text-decoration-color:#D91E2A;text-decoration-thickness:6px;text-underline-offset:10px}' : ''}
  .foot{position:absolute;left:72px;bottom:48px;display:flex;align-items:center;gap:18px;font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:500}
  .foot i{display:inline-block;width:44px;height:4px;background:#D91E2A}
  .mascot{position:absolute;right:-30px;bottom:-10px;width:440px;height:440px;object-fit:contain}
  .biglogo{position:absolute;right:40px;top:150px;width:300px;height:300px;opacity:.95}
  .biglogo svg{width:300px;height:300px}
  .hexbg{position:absolute;right:-120px;top:-140px;width:520px;height:520px;opacity:.10}
  .hexbg svg{width:520px;height:520px}
  </style></head><body>
  <div class="rule"></div>
  <div class="panel"></div>
  ${mascot ? `<div class="hexbg">${dark ? logoLight : logoDark}</div>` : ''}
  <div class="brand">${logo}<div><b>Smesh.dev</b><span>Software &amp; AI studio</span></div></div>
  <div class="kicker">${esc(kicker)}</div>
  <h1>${emph(title)}</h1>
  <div class="foot"><i></i>smesh.dev</div>
  ${mascotTag}
  </body></html>`;
}

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const only = new Set(process.argv.slice(2));
const manifestPath = path.join(root, 'scripts/og-manifest.json');
const manifest = only.size && fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
for (const [slug, kicker, title, theme, mascot] of cards) {
  if (only.size && !only.has(slug)) continue;
  await page.setContent(html(slug, kicker, title, theme, mascot), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = path.join(outDir, `${slug}.png`);
  await page.screenshot({ path: png, type: 'png' });
  execFileSync('python3', ['-c', `from PIL import Image; im=Image.open(${JSON.stringify(png)}).convert('RGB'); im.save(${JSON.stringify(png)}, optimize=True); im.save(${JSON.stringify(path.join(outDir, slug + '.webp'))}, 'WEBP', quality=86, method=6)`]);
  manifest[slug] = { kicker, title: title.replace(/\*/g, ''), theme, alt: `${title.replace(/\*/g, '')} — Smesh.dev` };
  console.log(slug, fs.statSync(png).size);
}
fs.writeFileSync(path.join(root, 'scripts/og-manifest.json'), JSON.stringify(manifest, null, 2));
await browser.close();
