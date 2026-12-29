export type ExplainerId =
  | 'saas-ops'
  | 'rag-product'
  | 'rls-architecture'
  | 'mvp-launch'
  | 'ops-console'
  | 'video-ads'
  | 'lead-handling'
  | 'whatsapp-bot'
  | 'animated-ads';

export interface ExplainerBeat {
  step: '01' | '02' | '03' | '04';
  tag: 'Problem' | 'Built' | 'How it works' | 'Outcome';
  shortTag: string;
  headline: string;
  caption: string;
}

export interface WorkExplainer {
  id: ExplainerId;
  windowTitle: string;
  badge: 'Representative build' | 'Architecture demo' | 'Concept sample';
  mascot?: {
    src: string;
    alt: string;
  };
  problemVisual: {
    eyebrow: string;
    title: string;
    items: { label: string; state: string }[];
  };
  builtVisual: {
    kind: 'workspace' | 'rag' | 'sql' | 'sprint' | 'ops' | 'video' | 'lead' | 'whatsapp' | 'carousel';
    title: string;
    subtitle: string;
    rows: { key: string; value: string; accent?: boolean }[];
    codeLine?: string;
  };
  flowNodes: [string, string, string, string];
  flowSub: [string, string, string, string];
  outcomeVisual: {
    headline: string;
    deliverables: [string, string, string];
    ownershipBadge: string;
  };
  beats: [ExplainerBeat, ExplainerBeat, ExplainerBeat, ExplainerBeat];
}

export const workExplainers: Record<ExplainerId, WorkExplainer> = {
  'saas-ops': {
    id: 'saas-ops',
    windowTitle: 'smesh://saas-ops-console',
    badge: 'Representative build',
    mascot: {
      src: '/images/mascot/mascot-working.webp',
      alt: 'Smesh.dev 3D clay mascot building a multi-tenant workspace',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Customer app & admin stuck in separate silos',
      items: [
        { label: 'orders_final_v7.xlsx', state: 'Manual copy' },
        { label: 'UI-only tenant check', state: 'Leak risk' },
        { label: 'Disconnected admin panel', state: 'No audit trail' },
      ],
    },
    builtVisual: {
      kind: 'workspace',
      title: 'Unified Customer + Ops Workspace',
      subtitle: 'Org → Workspace → Role · Shared Postgres',
      rows: [
        { key: 'Tenant', value: 'org_acme · RLS isolated', accent: true },
        { key: 'Queue', value: 'Review #1042 · Assigned' },
        { key: 'Contracts', value: 'Typed UI ↔ API ↔ SQL' },
      ],
      codeLine: 'POLICY tenant_iso USING (org_id = current_org())',
    },
    flowNodes: ['Auth', 'Workspace', 'Postgres RLS', 'Ops Audit'],
    flowSub: ['Role session', 'Typed UI', 'DB isolation', 'Every change'],
    outcomeVisual: {
      headline: 'One product, one database, zero lock-in',
      deliverables: [
        'Customer app + internal ops queue',
        'Database-enforced tenant isolation',
        'Full GitHub repo + walkthrough',
      ],
      ownershipBadge: '100% Code Ownership',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Separate customer UI and messy spreadsheets break at scale.',
        caption: 'Problem: Customer screens, admin tasks, and tenant rules live in disconnected tools.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'Customer workspace + operator console on one Postgres model.',
        caption: 'Built: Role-aware app shell and internal review queues sharing typed contracts.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Every request flows through typed APIs and Postgres RLS.',
        caption: 'Flow: Session auth → typed API → Postgres RLS policy → append-only ops audit.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Shipped into your GitHub with full documentation.',
        caption: 'Outcome: Production SaaS + ops console handed over with 100% code ownership.',
      },
    ],
  },

  'rag-product': {
    id: 'rag-product',
    windowTitle: 'smesh://grounded-ai-rag',
    badge: 'Representative build',
    mascot: {
      src: '/images/mascot/mascot-thinking.webp',
      alt: 'Smesh.dev 3D clay mascot inspecting grounded AI citations',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Ungrounded AI guesses when docs do not match',
      items: [
        { label: 'Confident wrong answer', state: 'No source' },
        { label: 'Silent prompt drift', state: 'No eval gate' },
        { label: 'No escalation path', state: 'Stuck user' },
      ],
    },
    builtVisual: {
      kind: 'rag',
      title: 'Grounded Answer + Inline Citation UI',
      subtitle: 'Approved docs only · Refuses when unsupported',
      rows: [
        { key: 'Query', value: 'What is the refund window?' },
        { key: 'Answer', value: '14 days from kickoff · [Doc §3.2]', accent: true },
        { key: 'Eval gate', value: 'Faithfulness check: PASS' },
      ],
      codeLine: 'if (score < 0.82) return escalateToHuman();',
    },
    flowNodes: ['Ingest', 'Vector Search', 'Eval Gate', 'Cited Answer'],
    flowSub: ['Versioned chunks', 'Source IDs', 'Faithfulness', 'Or refuse'],
    outcomeVisual: {
      headline: 'Answers you can verify — or a clean handoff',
      deliverables: [
        'Chunked retrieval mapped to source IDs',
        'Fixed eval set before prompt deploys',
        'Clear refusal + human escalation state',
      ],
      ownershipBadge: 'Verified Sources Only',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Generic AI wrappers hallucinate and hide where claims came from.',
        caption: 'Problem: Ungrounded bots invent answers with no citations or safety checks.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'AI product surface with inline citations and refusal UX.',
        caption: 'Built: Approved-source retrieval UI that cites exact paragraphs or refuses cleanly.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Docs ingest → vector search → eval gate → cited response.',
        caption: 'Flow: Versioned ingest → vector search → faithfulness eval → cited answer or handoff.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Predictable AI behavior inside an agreed latency budget.',
        caption: 'Outcome: Grounded AI pipeline with evals, citations, and 100% repo ownership.',
      },
    ],
  },

  'rls-architecture': {
    id: 'rls-architecture',
    windowTitle: 'smesh://postgres-rls-sql',
    badge: 'Architecture demo',
    mascot: {
      src: '/images/mascot/mascot-pointing.webp',
      alt: 'Smesh.dev 3D clay mascot pointing to PostgreSQL RLS architecture',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'One missed WHERE clause leaks another tenant’s rows',
      items: [
        { label: 'App-layer filter only', state: 'Fragile' },
        { label: 'Per-row policy call', state: 'Slow scan' },
        { label: 'Unlogged admin edits', state: 'Blind spot' },
      ],
    },
    builtVisual: {
      kind: 'sql',
      title: 'InitPlan-Friendly RLS + Tenant-Leading Indexes',
      subtitle: 'PostgreSQL planner uses index scan, not seq scan',
      rows: [
        { key: 'Policy', value: 'SELECT current_tenant_id() once', accent: true },
        { key: 'Index', value: '(tenant_id, created_at DESC)' },
        { key: 'Audit', value: 'actor · tenant · action · ts' },
      ],
      codeLine: 'EXPLAIN ANALYZE → Index Scan (InitPlan 1)',
    },
    flowNodes: ['Session', 'InitPlan', 'Index Scan', 'Audit Log'],
    flowSub: ['Tenant context', 'Read once', 'Sargable key', 'Append-only'],
    outcomeVisual: {
      headline: 'Database-level security that stays fast as rows grow',
      deliverables: [
        'InitPlan-optimized Postgres RLS policies',
        'Tenant-leading composite indexes',
        'Immutable append-only audit trail',
      ],
      ownershipBadge: 'Zero Cross-Tenant Leaks',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'UI-only tenant checks risk data leaks and slow table scans.',
        caption: 'Problem: Relying on app code alone for tenancy breaks under real row growth.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'InitPlan-friendly SQL policies with tenant-leading indexes.',
        caption: 'Built: Sargable RLS policies and explained query paths enforced inside Postgres.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Tenant ID loads once per statement and hits the index.',
        caption: 'Flow: Session tenant → InitPlan once → indexed read → append-only audit log.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Predictable p95 latency and least-privilege isolation.',
        caption: 'Outcome: Hardened SQL isolation, explained hot queries, and full audit history.',
      },
    ],
  },

  'mvp-launch': {
    id: 'mvp-launch',
    windowTitle: 'smesh://14-day-mvp-sprint',
    badge: 'Representative build',
    mascot: {
      src: '/images/mascot/mascot-celebrating.webp',
      alt: 'Smesh.dev 3D clay mascot celebrating a Day 14 MVP handoff',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Months of decks and wireframes — still nothing live',
      items: [
        { label: 'Scope creep every week', state: 'Blocked' },
        { label: 'Happy-path prototype only', state: 'No auth/QA' },
        { label: 'Agency holds the repo', state: 'Locked in' },
      ],
    },
    builtVisual: {
      kind: 'sprint',
      title: 'Day 1 → Day 14 Production Release',
      subtitle: 'One core workflow · Auth · Empty & error states',
      rows: [
        { key: 'Days 1–2', value: 'Lock user, job & architecture' },
        { key: 'Days 3–11', value: 'Core flow + data + integrations', accent: true },
        { key: 'Days 12–14', value: 'QA + repo + walkthrough' },
      ],
      codeLine: 'git push origin main → live on Day 14',
    },
    flowNodes: ['Days 1–2', 'Days 3–11', 'Days 12–14', 'Day 14'],
    flowSub: ['Written scope', 'Core build', 'Hardening QA', 'Repo yours'],
    outcomeVisual: {
      headline: 'Working software in users’ hands on Day 14',
      deliverables: [
        'Production auth + core workflow',
        'Empty, loading, and error states tested',
        'GitHub repo + env map + walkthrough',
      ],
      ownershipBadge: 'Day 14 Repo Transfer',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Founders lose months to bloated specs and fragile prototypes.',
        caption: 'Problem: Endless discovery and unshippable prototypes delay real user feedback.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'One production workflow with real auth and edge-case QA.',
        caption: 'Built: Focused first release with sessions, data model, and error handling.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: '2 days scope → 9 days build → 3 days QA → repo handoff.',
        caption: 'Flow: Days 1–2 scope → Days 3–11 build in open repo → Days 12–14 QA & handoff.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Live MVP, clean repo, and a recorded walkthrough you own.',
        caption: 'Outcome: Deployed Day 14 release transferred straight to your GitHub account.',
      },
    ],
  },

  'ops-console': {
    id: 'ops-console',
    windowTitle: 'smesh://ops-console',
    badge: 'Concept sample',
    mascot: {
      src: '/images/mascot/mascot-working.webp',
      alt: 'Smesh.dev 3D clay mascot running an internal ops console',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Orders chased across spreadsheets and group chats',
      items: [
        { label: 'orders_final_v7.xlsx', state: 'Out of sync' },
        { label: 'WhatsApp group updates', state: 'Buried' },
        { label: 'Manual status checks', state: 'Missed items' },
      ],
    },
    builtVisual: {
      kind: 'ops',
      title: 'Live Internal Orders & Review Queue',
      subtitle: 'One source of truth · Every status change logged',
      rows: [
        { key: '#1042', value: 'Cold brew · 2 cases · NEW', accent: true },
        { key: '#1041', value: 'Achar · gift box · PACKING' },
        { key: '#1040', value: 'Merch · 12 tees · SHIPPED' },
      ],
      codeLine: 'audit: Sara moved #1041 → Packing (14:08)',
    },
    flowNodes: ['Order In', 'Role Queue', 'One-Click Status', 'Audit Trail'],
    flowSub: ['Structured row', 'Assigned owner', 'Live update', 'Who + when'],
    outcomeVisual: {
      headline: 'One custom tool replaces five scattered tabs',
      deliverables: [
        'Role-based internal queue & filters',
        'Timestamped operator audit history',
        'Full code ownership — no per-seat tax',
      ],
      ownershipBadge: 'Zero Per-Seat Tax',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Spreadsheets and chat threads lose track of real orders.',
        caption: 'Problem: Teams waste hours reconciling spreadsheets and buried chat messages.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'A custom ops console built around your exact daily queue.',
        caption: 'Built: Clean status queue with roles, filters, and one-click updates.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Intake → role queue → status update → automatic audit log.',
        caption: 'Flow: New record → assigned operator → status transition → logged with who & when.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Faster ops with full visibility and code your team owns.',
        caption: 'Outcome: One internal console with audit trails and zero per-seat SaaS fees.',
      },
    ],
  },

  'video-ads': {
    id: 'video-ads',
    windowTitle: 'smesh://short-video-ads',
    badge: 'Concept sample',
    mascot: {
      src: '/images/mascot/mascot-pointing.webp',
      alt: 'Smesh.dev 3D clay mascot directing a short video ad cut',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Static product shots get scrolled past in 0.5 seconds',
      items: [
        { label: 'Flat catalog photo', state: 'No hook' },
        { label: 'Studio shoot quotes', state: 'Slow & costly' },
        { label: 'Wrong aspect ratio', state: 'Cropped text' },
      ],
    },
    builtVisual: {
      kind: 'video',
      title: 'Voiced Vertical & Landscape Ad Cuts',
      subtitle: 'Hook → Product → Offer → CTA · Beat-synced',
      rows: [
        { key: '0:00–0:03', value: 'Visual hook + voiceover', accent: true },
        { key: '0:03–0:18', value: 'Product details + synced captions' },
        { key: '0:18–0:25', value: 'Offer card + clear CTA' },
      ],
      codeLine: 'export: 9:16 Reels + 16:9 Landscape MP4',
    },
    flowNodes: ['Brief', 'Script + VO', 'Motion Cut', 'Multi-Ratio'],
    flowSub: ['Offer & angle', 'Pronunciation lock', 'Beat-synced SFX', '9:16 + 16:9'],
    outcomeVisual: {
      headline: 'Ready-to-run ads without booking a film crew',
      deliverables: [
        'Scripted voiceover + synced captions',
        'Vertical (9:16) & landscape (16:9) exports',
        'Clean files ready for Reels, TikTok & Meta',
      ],
      ownershipBadge: 'Boost-Ready Exports',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Static posts blend into the feed while shoots take weeks.',
        caption: 'Problem: Flat photos lose attention fast and traditional video shoots stall launches.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'High-contrast voiced ad cuts with synced captions and SFX.',
        caption: 'Built: Hook-first short video ads tailored to your offer in 9:16 and 16:9.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Product brief → voiceover → motion cut → multi-ratio delivery.',
        caption: 'Flow: Approved brief → scripted VO → beat-synced motion → ready-to-post MP4s.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Finished vertical and landscape ad files ready to publish.',
        caption: 'Outcome: Boost-ready video ads delivered cleanly with full usage rights.',
      },
    ],
  },

  'lead-handling': {
    id: 'lead-handling',
    windowTitle: 'smesh://auto-lead-handling',
    badge: 'Concept sample',
    mascot: {
      src: '/images/mascot/mascot-pointing.webp',
      alt: 'Smesh.dev 3D clay mascot routing a qualified lead',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Good enquiries sit unread beside spam submissions',
      items: [
        { label: 'Unfiltered inbox', state: 'Spam mixed in' },
        { label: 'Slow manual reply', state: 'Lead goes cold' },
        { label: 'No budget context', state: 'Wasted calls' },
      ],
    },
    builtVisual: {
      kind: 'lead',
      title: 'Instant Lead Scoring & Priority Routing',
      subtitle: 'Filters spam · Summarizes intent · Alerts owner',
      rows: [
        { key: 'Ayesha (sample)', value: 'Web app · Qualified → Priority', accent: true },
        { key: 'Daniel (sample)', value: 'Exploring → Follow-up list' },
        { key: 'Bot (sample)', value: 'Spam → Filtered out' },
      ],
      codeLine: 'route: priority_queue → WhatsApp alert sent',
    },
    flowNodes: ['Form In', 'Spam Filter', 'Qualify', 'Owner Alert'],
    flowSub: ['Web / ad lead', 'Drop bots', 'Budget & fit', 'WhatsApp / email'],
    outcomeVisual: {
      headline: 'Every real buyer gets a fast, structured response',
      deliverables: [
        'Instant buyer acknowledgment + routing',
        'Spam filtering before your inbox sees it',
        'Clean summary pushed to WhatsApp or CRM',
      ],
      ownershipBadge: 'Zero Missed Leads',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Hot leads cool off while buried in spam and manual triage.',
        caption: 'Problem: Unfiltered forms mix ready buyers with spam and delay follow-up.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'Automated intake that filters, scores, and routes every lead.',
        caption: 'Built: Custom lead router that separates ready buyers, explorers, and bots.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Submission → spam filter → qualification → instant owner alert.',
        caption: 'Flow: Form submit → spam check → fit summary → instant WhatsApp or inbox alert.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Fast replies for real buyers and a quiet, clean queue.',
        caption: 'Outcome: Qualified leads reach you first with full context, on code you own.',
      },
    ],
  },

  'whatsapp-bot': {
    id: 'whatsapp-bot',
    windowTitle: 'smesh://whatsapp-assistant',
    badge: 'Concept sample',
    mascot: {
      src: '/images/mascot/mascot-welcome.webp',
      alt: 'Smesh.dev 3D clay mascot welcoming a WhatsApp enquiry',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'After-hours WhatsApp messages wait until morning',
      items: [
        { label: 'Repeated FAQ replies', state: 'Manual time' },
        { label: 'Missed night enquiries', state: 'Lost booking' },
        { label: 'No structured summary', state: 'Scattered' },
      ],
    },
    builtVisual: {
      kind: 'whatsapp',
      title: 'Grounded WhatsApp Booking & FAQ Assistant',
      subtitle: 'Approved answers · Clean human handoff',
      rows: [
        { key: 'Customer', value: 'Book Saturday 14:00?' },
        { key: 'Assistant', value: 'Slot open · Name to hold it?', accent: true },
        { key: 'Handoff', value: 'Alert → Team confirmation' },
      ],
      codeLine: 'handoff: Sara · Sat 14:00 → owner notified',
    },
    flowNodes: ['WhatsApp In', 'Approved KB', 'Collect Details', 'Human Handoff'],
    flowSub: ['24/7 reply', 'No guessing', 'Name & slot', 'Team confirms'],
    outcomeVisual: {
      headline: 'Instant WhatsApp replies with your team in control',
      deliverables: [
        'Grounded FAQ & booking collection flow',
        'Automatic escalation to a human anytime',
        'Custom codebase you own outright',
      ],
      ownershipBadge: 'Human Always in Control',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Customers message at night and move on if nobody replies.',
        caption: 'Problem: Manual WhatsApp replies miss after-hours buyers and repeat basic FAQs.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'A custom WhatsApp assistant grounded in your business info.',
        caption: 'Built: Fast, polite WhatsApp flow that answers FAQs and collects booking details.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Message in → approved KB → capture details → team handoff.',
        caption: 'Flow: Customer message → approved knowledge → slot/order capture → human alert.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Confirmed leads waiting in your queue, never left hanging.',
        caption: 'Outcome: 24/7 structured WhatsApp intake with clean human handoff and owned code.',
      },
    ],
  },

  'animated-ads': {
    id: 'animated-ads',
    windowTitle: 'smesh://animated-ad-carousel',
    badge: 'Concept sample',
    mascot: {
      src: '/images/mascot/mascot-celebrating.webp',
      alt: 'Smesh.dev 3D clay mascot showcasing a 4:5 animated ad carousel',
    },
    problemVisual: {
      eyebrow: 'Before',
      title: 'Static feed ads blur into the scroll in half a second',
      items: [
        { label: 'Flat Canva slide', state: 'Ignored' },
        { label: 'Tiny unreadable text', state: 'Skipped' },
        { label: 'No clear offer CTA', state: 'Zero clicks' },
      ],
    },
    builtVisual: {
      kind: 'carousel',
      title: '5–7 Slide 4:5 Kinetic Ad Carousel Kit',
      subtitle: 'Seamless 5.0s loops · High-res stills included',
      rows: [
        { key: 'Slide 01', value: 'Hook visual + bold offer strip', accent: true },
        { key: 'Slides 2–6', value: 'Product proof + kinetic callouts' },
        { key: 'Final slide', value: 'Direct CTA + WhatsApp / URL' },
      ],
      codeLine: 'pack: 4:5 MP4 loops (1080×1350) + PNG stills',
    },
    flowNodes: ['Ad Brief', 'Storyboard', 'Kinetic Motion', 'Boost Kit'],
    flowSub: ['Offer & angle', '5–7 slides', '5.0s seamless', 'MP4 + stills'],
    outcomeVisual: {
      headline: 'Thumb-stopping carousels ready to boost in 4–7 days',
      deliverables: [
        '5–7 seamless 4:5 looping MP4 ad slides',
        'Matching high-res stills for feed & LinkedIn',
        'No actors or studio shoot required',
      ],
      ownershipBadge: '4–7 Day Turnaround',
    },
    beats: [
      {
        step: '01',
        tag: 'Problem',
        shortTag: 'Problem',
        headline: 'Static social ads get scrolled past before the offer lands.',
        caption: 'Problem: Flat graphics blend into crowded feeds and hide the call to action.',
      },
      {
        step: '02',
        tag: 'Built',
        shortTag: 'Built',
        headline: 'A 5–7 slide 4:5 animated carousel built for mobile feeds.',
        caption: 'Built: High-contrast kinetic slides with clear product callouts and offer strips.',
      },
      {
        step: '03',
        tag: 'How it works',
        shortTag: 'Flow',
        headline: 'Brief → storyboard → 5.0s kinetic loops → boost-ready pack.',
        caption: 'Flow: Offer brief → slide storyboard → seamless motion loops → MP4 + still exports.',
      },
      {
        step: '04',
        tag: 'Outcome',
        shortTag: 'Outcome',
        headline: 'Complete carousel kit ready for Instagram, Meta & LinkedIn.',
        caption: 'Outcome: 5–7 looping MP4s plus high-res stills delivered in 4–7 business days.',
      },
    ],
  },
};
