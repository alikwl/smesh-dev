// Fixed-price "fix" services approved by Haider Ali on 30 Dec 2026.
// Kept separate from `services` so the existing service pages and demos stay unchanged.

export interface FixedTier {
  name: string;
  price: string;
  time: string;
  note: string;
}

export interface FixedService {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  kicker: string;
  headline: string;
  headlineEm: string;
  summary: string;
  price: string;
  timeline: string;
  lowPrice: string;
  highPrice: string;
  pickerLabel: string;
  pickerNote: string;
  problem: { title: string; body: string; pains: string[] };
  audience: string[];
  included: string[];
  steps: { title: string; body: string; ui: string }[];
  tiers: FixedTier[];
  handoff: string[];
  compare: { before: { title: string; lines: string[] }; after: { title: string; lines: string[] } };
  faqs: { question: string; answer: string }[];
  related: { href: string; label: string }[];
}

export const fixedServices: FixedService[] = [
  {
    slug: 'vibe-code-rescue',
    title: 'Vibe-Code Rescue',
    shortTitle: 'Vibe-Code Rescue',
    seoTitle: 'Vibe-Code Rescue — Fix Lovable & Bolt Apps | Smesh.dev',
    metaDescription:
      'Fix a Lovable, Bolt, Cursor, or Replit app stuck in AI bug loops. $199 audit in 24 hours, production fixes from $750 in 5–7 days. You own the code.',
    kicker: 'Fixed-price fix · AI-built apps',
    headline: 'Your AI-built app is stuck in bug loops.',
    headlineEm: 'Get it unstuck.',
    summary:
      'Vibe-Code Rescue is for founders whose app, built with Lovable, Bolt, Cursor, or Replit, keeps breaking on sign-in, the database schema, payments, or the production deploy. A senior engineer reads the code, finds the real cause, and fixes it in your repository.',
    price: '$199 audit · fix $750–$2,500',
    timeline: '24h audit · 5–7 days fix',
    lowPrice: '199',
    highPrice: '2500',
    pickerLabel: 'Stuck AI-built app',
    pickerNote: 'Lovable, Bolt, Cursor, or Replit app caught in bug loops',
    problem: {
      title: 'The demo worked. Production does not, and every AI fix breaks something else.',
      body: 'AI builders are fast at the first version. When sign-in, data, payments, or deployment go wrong, the same tool often patches the symptom, undoes an earlier fix, and loops. The app needs someone to read the whole codebase and fix the cause.',
      pains: [
        'Sign-in, sessions, or password reset fail for real users',
        'Database tables, relations, or migrations drifted from what the app expects',
        'Payments or checkout break between the test and live environment',
        'The production deploy fails, or works locally but not on the live domain',
      ],
    },
    audience: [
      'Founders with a Lovable or Bolt app that will not launch',
      'Builders using Cursor or Replit whose fixes keep regressing',
      'Teams preparing a bolt.new app for production before customers arrive',
      'Anyone who wants a written audit before paying for a larger fix',
    ],
    included: [
      'Full read of the repository, dependencies, and environment setup',
      'Auth and session flow checked end to end',
      'Database schema, relations, and migrations reviewed',
      'Payment and checkout paths tested in test and live modes',
      'Build and production deploy reproduced and fixed',
      'Secrets and API keys checked so none ship in the browser bundle',
      'Prioritised list of issues: blocking, risky, and nice to have',
      'Fixes committed to your repository with clear commit messages',
    ],
    steps: [
      { title: 'Share access', body: 'Invite me to the repository, or export the project. Tell me what breaks and what you already tried.', ui: 'Repo access · error notes' },
      { title: 'Audit in 24 hours', body: 'I trace each failure to its cause and send a written report with the fix plan and a fixed quote.', ui: 'Written audit · fixed quote' },
      { title: 'Fix and hand off', body: 'Approved fixes land in your repository within 5–7 days, with a walkthrough of what changed.', ui: 'Fixed code in your repo' },
    ],
    tiers: [
      { name: 'Audit', price: '$199', time: '24 hours', note: 'Code review, root-cause report, and a fixed quote for the repair.' },
      { name: 'Fix', price: '$750–$2,500', time: '5–7 days', note: 'The approved fixes built, tested, and committed. Price depends on scope.' },
    ],
    handoff: [
      'Fixed code committed to your own repository',
      'A written report of what was broken, what changed, and why',
      'Deploy notes and environment variables documented',
      'A walkthrough so you or another developer can continue',
    ],
    compare: {
      before: { title: 'Before', lines: ['Login → 401 after refresh', 'Deploy failed: build error', 'AI patch #14: still broken'] },
      after: { title: 'After', lines: ['Login → session persists', 'Deploy → build passed', 'Root cause fixed in repo'] },
    },
    faqs: [
      { question: 'What does the $199 Vibe-Code Rescue audit include?', answer: 'A full read of your repository, checks of sign-in, database schema, payments, and the production deploy, and a written report that lists each issue, its cause, and the fix plan with a fixed quote.' },
      { question: 'Which AI builders do you work with?', answer: 'Apps built with Lovable, Bolt, Cursor, Replit, and similar AI coding tools. If the code can be exported to a repository, it can be audited and fixed.' },
      { question: 'How long does a fix take?', answer: 'The audit is delivered within 24 hours. Most fixes take 5–7 days, depending on how many areas are affected.' },
      { question: 'Do I have to buy the fix after the audit?', answer: 'No. The audit report is yours to keep. You can use it yourself, hand it to another developer, or ask Smesh.dev to do the fix.' },
      { question: 'Will I own the fixed code?', answer: 'Yes. 100% code ownership. Fixes are committed to your repository, and you work directly with the engineer who did the work.' },
    ],
    related: [
      { href: '/services/stripe-webhook-fix/', label: 'Stripe Webhook & Billing Fix' },
      { href: '/services/ai-site-indexing-fix/', label: 'AI-Built Site Google Indexing Fix' },
      { href: '/services/mvp-sprints/', label: 'MVP Sprints' },
    ],
  },
  {
    slug: 'stripe-webhook-fix',
    title: 'Stripe Webhook & Billing Fix',
    shortTitle: 'Stripe Webhook Fix',
    seoTitle: 'Stripe Webhook & Billing Fix — $199–$599 | Smesh.dev',
    metaDescription:
      'Fix Stripe webhook signature errors, duplicate orders from retries, race conditions, and broken subscription states. Fixed price $199–$599, done in 1–3 days.',
    kicker: 'Fixed-price fix · Payments',
    headline: 'Stripe says paid, but your app',
    headlineEm: 'disagrees.',
    summary:
      'Stripe Webhook & Billing Fix repairs payment events that fail signature checks, retries that create duplicate rows or orders, race conditions, and subscriptions stuck in the wrong state. Built for apps from Lovable and other AI builders, and for hand-written code.',
    price: '$199–$599',
    timeline: '1–3 days',
    lowPrice: '199',
    highPrice: '599',
    pickerLabel: 'Stripe payments failing',
    pickerNote: 'Signature errors, duplicate orders, wrong subscription status',
    problem: {
      title: 'Customers pay, but orders go missing, double up, or never unlock.',
      body: 'Stripe sends events to your webhook, and small mistakes there cost real money. A wrong signing secret, a body parsed before verification, or a handler that is not safe to run twice can lose orders or create duplicates.',
      pains: [
        'Stripe webhook signature error: "No signatures found matching the expected signature"',
        'Retries create duplicate rows, orders, or credits',
        'Race conditions between the checkout redirect and the webhook',
        'Subscriptions stay active after cancellation, or never activate after payment',
      ],
    },
    audience: [
      'Founders whose Lovable Stripe webhook fails in production',
      'SaaS teams with subscriptions stuck in the wrong state',
      'Shops seeing duplicate or missing orders after payment',
      'Developers who need billing fixed before launch day',
    ],
    included: [
      'Webhook endpoint, signing secret, and raw-body handling checked',
      'Signature verification tested with Stripe CLI events',
      'Idempotent event handling so retries never create duplicates',
      'Race conditions between checkout, redirect, and webhook removed',
      'Subscription lifecycle events mapped to the correct account state',
      'Test-mode and live-mode configuration compared',
      'Logging so failed events are visible and can be replayed',
      'Fixes committed to your repository',
    ],
    steps: [
      { title: 'Reproduce', body: 'Share repository access and Stripe test-mode access. I replay the failing events and capture the exact error.', ui: 'Replay failing events' },
      { title: 'Fix the cause', body: 'Signature verification, idempotency, and subscription states are fixed in code, within the agreed fixed price.', ui: 'Verify → dedupe → sync' },
      { title: 'Test and hand off', body: 'Events are replayed, including retries, and you receive the fixed code and a written report in 1–3 days.', ui: 'Retries tested · report sent' },
    ],
    tiers: [
      { name: 'Single issue', price: 'From $199', time: '1–2 days', note: 'One failing webhook, signature error, or duplicate-event problem.' },
      { name: 'Billing flow', price: 'Up to $599', time: '2–3 days', note: 'Several event types, subscription states, and checkout race conditions.' },
    ],
    handoff: [
      'Fixed webhook and billing code in your repository',
      'A written report of the cause, the fix, and how it was tested',
      'Notes on replaying events and checking logs',
      'A walkthrough of the payment flow',
    ],
    compare: {
      before: { title: 'Before', lines: ['POST /stripe/webhook', '500 Signature mismatch', 'Retry → duplicate order'] },
      after: { title: 'After', lines: ['POST /stripe/webhook', '200 OK · idempotent', 'Retry → no duplicate'] },
    },
    faqs: [
      { question: 'Why does my Stripe webhook return a signature error?', answer: 'Common causes are the wrong signing secret, test and live secrets mixed up, or the request body being parsed or modified before verification. The fix checks each of these and verifies events with the raw request body.' },
      { question: 'Why do Stripe retries create duplicate orders?', answer: 'Stripe can send the same event more than once. If the handler does not record processed event IDs, each retry runs the order logic again. The fix makes the handler idempotent so repeats are ignored.' },
      { question: 'Can you fix a Lovable Stripe webhook?', answer: 'Yes. Lovable apps and other AI-built apps are common here. The webhook code is reviewed in the repository and fixed the same way as hand-written code.' },
      { question: 'How much does a Stripe webhook fix cost?', answer: 'Between $199 and $599, fixed before work starts. A single failing webhook sits at the lower end; several event types and subscription states sit higher.' },
      { question: 'How long does it take?', answer: 'Most Stripe webhook and billing fixes take 1–3 days, including replaying events and testing retries.' },
    ],
    related: [
      { href: '/services/vibe-code-rescue/', label: 'Vibe-Code Rescue' },
      { href: '/services/web-apps-saas/', label: 'Web Apps & SaaS' },
      { href: '/services/email-deliverability-fix/', label: 'Email Deliverability & DNS Fix' },
    ],
  },
  {
    slug: 'mcp-server-setup',
    title: 'Custom MCP Server Setup',
    shortTitle: 'MCP Server Setup',
    seoTitle: 'Custom MCP Server Setup for Claude & ChatGPT | Smesh.dev',
    metaDescription:
      'Connect Claude or ChatGPT to your private database, CRM, or internal tools with a custom remote MCP server: OAuth, scoped permissions, and injection guards.',
    kicker: 'Fixed-price fix · AI connectors',
    headline: 'Connect Claude or ChatGPT to your data,',
    headlineEm: 'safely.',
    summary:
      'Custom MCP Server Setup builds a remote Model Context Protocol server so Claude, ChatGPT, or another AI assistant can read and act on your private database, CRM, or internal tools, with OAuth sign-in, scoped permissions, and prompt-injection guards.',
    price: '$199–$599',
    timeline: '3–7 days',
    lowPrice: '199',
    highPrice: '599',
    pickerLabel: 'Need AI connected to your data',
    pickerNote: 'Claude or ChatGPT working with your database, CRM, or tools',
    problem: {
      title: 'Your AI assistant is smart, but it cannot see the data your business runs on.',
      body: 'Connecting an assistant to private systems needs more than a quick script. Without proper sign-in and limits, a connector can expose too much data, or follow instructions hidden inside the content it reads.',
      pains: [
        'Copying data into chat by hand every day',
        'A remote MCP server that fails OAuth or will not connect',
        'Tools that can read or change more than they should',
        'No protection against instructions hidden in records or documents',
      ],
    },
    audience: [
      'Teams that want Claude or ChatGPT to answer from internal data',
      'Founders connecting an assistant to a CRM or internal tool',
      'Developers with MCP server errors during remote deployment',
      'Operators who need read-only access for AI by default',
    ],
    included: [
      'Use cases and allowed actions agreed before building',
      'Remote MCP server with clearly defined tools',
      'OAuth sign-in for remote clients',
      'Scoped permissions, read-only unless write access is needed',
      'Prompt-injection guards: tool output treated as data, not instructions',
      'Confirmation step before any write or delete action',
      'Deployment with secrets kept on the server',
      'Connection tested from Claude and ChatGPT where supported',
    ],
    steps: [
      { title: 'Map the access', body: 'Which data, which actions, and who may use them. Read-only by default.', ui: 'Data · actions · users' },
      { title: 'Build and secure', body: 'The MCP server, OAuth, scoped permissions, and injection guards are built and tested.', ui: 'OAuth · scopes · guards' },
      { title: 'Deploy and hand off', body: 'The server is deployed, connected to your assistant, and handed over with setup notes in 3–7 days.', ui: 'Deployed · notes included' },
    ],
    tiers: [
      { name: 'Single source', price: 'From $199', time: '3–4 days', note: 'One database, CRM, or tool, with read-only tools and OAuth.' },
      { name: 'Multiple tools', price: 'Up to $599', time: '5–7 days', note: 'Several sources, write actions with confirmation, and custom permissions.' },
    ],
    handoff: [
      'MCP server source code in your repository',
      'Deployment and configuration notes',
      'A written report of tools, scopes, and security choices',
      'A walkthrough of connecting and revoking access',
    ],
    compare: {
      before: { title: 'Before', lines: ['Connector: open endpoint', 'Scope: read + write all', 'Tool output trusted as instructions'] },
      after: { title: 'After', lines: ['Connector: OAuth sign-in', 'Scope: read-only, per tool', 'Tool output treated as data'] },
    },
    faqs: [
      { question: 'What is an MCP server?', answer: 'A Model Context Protocol server exposes tools and data to AI assistants such as Claude and ChatGPT through a standard interface, so the assistant can look up records or run approved actions.' },
      { question: 'Can you deploy a remote MCP server with OAuth?', answer: 'Yes. Remote servers are deployed with OAuth sign-in so only approved users can connect, and each connection gets only the scopes it needs.' },
      { question: 'Can you fix MCP server errors?', answer: 'Yes. Connection failures, OAuth errors, and tools that do not appear in the client are diagnosed and fixed as part of the setup or as a standalone fix.' },
      { question: 'How do you guard against prompt injection?', answer: 'Content returned by tools is treated as data, not instructions. Write and delete actions need confirmation, and permissions are scoped so a bad instruction cannot reach more than it should.' },
      { question: 'How much does a custom MCP server cost?', answer: 'Between $199 and $599, fixed before work starts, with delivery in 3–7 days depending on the number of sources and actions.' },
    ],
    related: [
      { href: '/services/ai-products-agents/', label: 'AI Products & Agents' },
      { href: '/services/ops-consoles-custom-tools/', label: 'Ops Consoles & Custom Tools' },
      { href: '/services/vibe-code-rescue/', label: 'Vibe-Code Rescue' },
    ],
  },
  {
    slug: 'ai-site-indexing-fix',
    title: 'AI-Built Site Google Indexing Fix',
    shortTitle: 'Indexing Fix',
    seoTitle: 'AI-Built Site Google Indexing Fix — Lovable SEO | Smesh.dev',
    metaDescription:
      'Lovable site not showing on Google? Fix empty HTML, wrong canonicals, and missing sitemaps so AI-built sites are visible to Google and AI search. $299–$799.',
    kicker: 'Fixed-price fix · Search visibility',
    headline: 'Your AI-built site is live, but Google',
    headlineEm: 'cannot see it.',
    summary:
      'AI-Built Site Google Indexing Fix makes sites from Lovable and other AI builders visible to Google and AI search. It fixes pages that ship empty HTML, canonicals that point to a preview domain, and missing sitemaps or metadata.',
    price: '$299–$799',
    timeline: '2–4 days',
    lowPrice: '299',
    highPrice: '799',
    pickerLabel: 'Site not on Google',
    pickerNote: 'AI-built site with empty HTML, wrong canonicals, or no sitemap',
    problem: {
      title: 'The site looks fine in a browser, but search engines receive an empty page.',
      body: 'Many AI builders ship single-page apps. The browser fills in the content with JavaScript, but the first HTML response can be nearly empty. Add a canonical tag that points to the default preview domain, and Google may skip or misread the site.',
      pains: [
        'Lovable site not showing on Google after launch',
        'Page source has an empty root element and no headings',
        'Canonical tags point to a preview domain instead of your domain',
        'No sitemap, robots.txt, titles, or descriptions per page',
      ],
    },
    audience: [
      'Founders whose Lovable site is not indexed',
      'Teams that launched on a custom domain but still rank for nothing',
      'Businesses that want to be cited by AI search tools',
      'Builders who need to fix Lovable SEO before a launch',
    ],
    included: [
      'Crawl of the live site and a check of what the raw HTML contains',
      'Pre-rendering or static output so each page ships real HTML',
      'Canonical tags pointed at your own domain',
      'Unique titles, meta descriptions, and one clear H1 per page',
      'sitemap.xml and robots.txt created or corrected',
      'Structured data for the organisation and key pages',
      'Open Graph and social preview tags',
      'Google Search Console sitemap submission and indexing checks',
    ],
    steps: [
      { title: 'Diagnose', body: 'I compare what visitors see with what crawlers receive, and list every indexing blocker.', ui: 'Raw HTML vs rendered page' },
      { title: 'Fix', body: 'Rendering, canonicals, metadata, sitemap, and structured data are fixed in your repository.', ui: 'Real HTML · correct canonical' },
      { title: 'Submit and verify', body: 'The sitemap is submitted, pages are checked in Search Console, and you get a written report in 2–4 days.', ui: 'Sitemap submitted · verified' },
    ],
    tiers: [
      { name: 'Small site', price: 'From $299', time: '2–3 days', note: 'Up to about 10 pages, with rendering, canonicals, metadata, and sitemap.' },
      { name: 'Larger site', price: 'Up to $799', time: '3–4 days', note: 'More pages or templates, structured data, and redirect cleanup.' },
    ],
    handoff: [
      'Fixed site code in your repository',
      'A written before-and-after report of crawl and indexing checks',
      'Sitemap and robots.txt in place',
      'Notes on checking indexing in Search Console',
    ],
    compare: {
      before: { title: 'Before', lines: ['<div id="root"></div>', 'canonical → preview domain', 'sitemap.xml → 404'] },
      after: { title: 'After', lines: ['<h1>Real page content</h1>', 'canonical → your domain', 'sitemap.xml → 200 OK'] },
    },
    faqs: [
      { question: 'Why is my Lovable site not showing on Google?', answer: 'Often the page ships almost empty HTML that relies on JavaScript, the canonical tag points to the default preview domain, or there is no sitemap. Each of these makes it harder for Google to index the site correctly.' },
      { question: 'How do you fix Lovable SEO and indexing?', answer: 'By making each page return real HTML through pre-rendering or static output, pointing canonicals to your domain, and adding titles, descriptions, a sitemap, robots.txt, and structured data.' },
      { question: 'Does this help with AI search tools?', answer: 'Yes. AI search tools also rely on readable page content, clear structure, and consistent metadata, so the same fixes help them read and cite your pages.' },
      { question: 'How long until Google indexes the site?', answer: 'The fixes take 2–4 days. When Google recrawls is up to Google, so indexing can take days to weeks after the fixes are live.' },
      { question: 'How much does the indexing fix cost?', answer: 'Between $299 and $799, fixed before work starts, depending on the number of pages and templates.' },
    ],
    related: [
      { href: '/services/vibe-code-rescue/', label: 'Vibe-Code Rescue' },
      { href: '/services/web-apps-saas/', label: 'Web Apps & SaaS' },
      { href: '/services/email-deliverability-fix/', label: 'Email Deliverability & DNS Fix' },
    ],
  },
  {
    slug: 'email-deliverability-fix',
    title: 'Email Deliverability & DNS Fix',
    shortTitle: 'Email & DNS Fix',
    seoTitle: "Email Deliverability & DNS Fix | Smesh.dev",
    metaDescription:
      'SPF, DKIM, and DMARC setup service for business email and contact forms. Fix website contact form emails going to spam in 24–48 hours, $79–$249.',
    kicker: 'Fixed-price fix · Email & DNS',
    headline: 'Your emails land in spam.',
    headlineEm: 'Fix the DNS.',
    summary:
      'Email Deliverability & DNS Fix sets up SPF, DKIM, and DMARC correctly so business email and website contact form messages reach the inbox instead of spam. One wrong DNS record can break company email, so every change is checked before and after.',
    price: '$79–$249',
    timeline: '24–48 hrs',
    lowPrice: '79',
    highPrice: '249',
    pickerLabel: 'Emails landing in spam',
    pickerNote: 'SPF, DKIM, or DMARC missing or misconfigured',
    problem: {
      title: 'Gmail and Outlook reject or hide mail that is not authenticated.',
      body: 'Mailbox providers check SPF, DKIM, and DMARC to decide whether a message really comes from your domain. Missing, duplicated, or conflicting records send legitimate mail to spam, and contact form notifications are often the first to disappear.',
      pains: [
        'Website contact form emails going to spam or never arriving',
        'SPF record missing, duplicated, or over the lookup limit',
        'DKIM not enabled or the key not published in DNS',
        'No DMARC record, or a policy that breaks legitimate senders',
      ],
    },
    audience: [
      'Businesses whose contact form enquiries land in spam',
      'Teams whose company email suddenly fails after a DNS change',
      'Founders setting up a new domain for email and a website',
      'Anyone told by a provider to add SPF, DKIM, or DMARC',
    ],
    included: [
      'Current DNS records reviewed: SPF, DKIM, DMARC, and MX',
      'Every sending service listed: mailbox, website forms, newsletters, apps',
      'SPF corrected into one valid record',
      'DKIM enabled and published for each sender',
      'DMARC added with a sensible starting policy and reports',
      'Contact form sender and reply-to settings checked',
      'Test messages checked for SPF, DKIM, and DMARC results',
      'Before-and-after record list documented',
    ],
    steps: [
      { title: 'Check', body: 'Share DNS access or add records yourself from my list. I review current records and test a real message.', ui: 'DNS audit · test message' },
      { title: 'Fix records', body: 'SPF, DKIM, and DMARC are corrected without breaking existing mail.', ui: 'SPF · DKIM · DMARC' },
      { title: 'Verify and report', body: 'New test messages are checked, and you receive the record list and a written report in 24–48 hours.', ui: 'pass · pass · pass' },
    ],
    tiers: [
      { name: 'Single domain', price: 'From $79', time: '24 hours', note: 'One domain, SPF, DKIM, and DMARC checked and corrected.' },
      { name: 'Multiple senders', price: 'Up to $249', time: '24–48 hrs', note: 'Several sending services, contact form fixes, and DMARC report review.' },
    ],
    handoff: [
      'Correct DNS records live on your domain',
      'A written report with before-and-after records and test results',
      'A list of every service allowed to send for your domain',
      'Notes on reading DMARC reports',
    ],
    compare: {
      before: { title: 'Before', lines: ['SPF: two records found', 'DKIM: no key published', 'DMARC: none → spam folder'] },
      after: { title: 'After', lines: ['SPF: pass', 'DKIM: pass', 'DMARC: pass → inbox'] },
    },
    faqs: [
      { question: 'Why are my website contact form emails going to spam?', answer: 'Usually the form sends from your domain without SPF or DKIM alignment, or the sending service is missing from SPF. The fix authenticates the sender and checks the form settings.' },
      { question: 'What do SPF, DKIM, and DMARC do?', answer: 'SPF lists which servers may send for your domain, DKIM signs messages so they cannot be altered, and DMARC tells receivers what to do when checks fail and sends reports.' },
      { question: 'Will changing DNS break my email?', answer: 'Records are reviewed before any change, and existing senders are kept in SPF. Changes are tested with real messages afterwards.' },
      { question: 'How long does the email deliverability fix take?', answer: 'Most fixes take 24–48 hours, including DNS propagation and test messages.' },
      { question: 'How much does SPF, DKIM, and DMARC setup cost?', answer: 'Between $79 and $249, fixed before work starts, depending on the number of domains and sending services.' },
    ],
    related: [
      { href: '/services/auto-lead-handling/', label: 'Auto Lead Handling' },
      { href: '/services/ai-site-indexing-fix/', label: 'AI-Built Site Google Indexing Fix' },
      { href: '/services/stripe-webhook-fix/', label: 'Stripe Webhook & Billing Fix' },
    ],
  },
];
