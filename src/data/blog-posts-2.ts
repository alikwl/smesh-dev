import type { BlogPost } from './blog-types';

export const blogPostsPart2: BlogPost[] = [
  {
    number: '05',
    slug: 'how-to-brief-an-ai-video-ad',
    title: 'How to brief an AI video ad so it sounds like your brand',
    seoTitle: 'How to Brief an AI Video Ad That Sounds On-Brand | Smesh.dev',
    description:
      'Write a sharp five-line video ad brief before generating scripts: lock audience, pain point, verifiable proof, banned words, and vertical/landscape exports.',
    category: 'Video & Ads',
    audience: 'Marketing leads at SaaS and e-commerce companies.',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-26',
    readingMinutes: 6,
    tags: ['video briefs', 'AI video ads', 'brand voice', 'SaaS marketing', 'copywriting'],
    ogSlug: 'blog-how-to-brief-an-ai-video-ad',
    ogTheme: 'navy',
    ogPose: 'celebrating',
    ogHeadline: 'Sharp brief in. *Brand-safe ad out.*',
    shortAnswer:
      'An AI-assisted video ad sounds like your brand when your brief locks five constraints before a script is drafted: who the buyer is, the single friction point, the proof you can actually show on screen, the exact words you refuse to use, and the closing action — followed by honest labelling and dual vertical/landscape export specs.',
    keyTakeaways: [
      'Generic prompts produce generic ad copy ("Supercharge your workflow!"). Tight exclusions create voice.',
      'One 25–35 second ad carries one message cleanly; split secondary features into a second video instead.',
      'Never include invented statistics, unverified savings claims, or fictional customer quotes.',
      'Plan both 9:16 vertical and 16:9 landscape layouts from one master script before rendering visuals.',
    ],
    sections: [
      {
        id: 'five-line-brief',
        heading: 'The five lines every ad brief should contain',
        blocks: [
          {
            type: 'p',
            text: 'When teams complain that AI-generated ads sound stiff or robotic, the issue is almost always an underspecified brief. Asking a model to "write a punchy 30-second video ad for our SaaS" leaves the model guessing your buyer, your tone, and what separates you from ten competitors. Give it five locked lines first.',
          },
          {
            type: 'code',
            label: 'Five-line video ad brief template',
            lang: 'text',
            code: `1. Audience:       Who is watching, in one plain phrase (no "businesses of all sizes")
2. Single pain:    The one concrete frustration happening right now
3. Verifiable proof: What can be shown on screen — UI flow, feature, spec, or product photo
4. Voice & bans:   3 tone words + exact buzzwords and claims that are forbidden
5. Closing action: One specific next step (book a brief, message WhatsApp, try live demo)`,
          },
          {
            type: 'p',
            text: 'Line 4 does more work than most people expect. Banning phrases like "next-generation," "revolutionize," "all-in-one solution," and "unlock your potential" immediately forces shorter, more concrete verbs that sound closer to how a real founder or product lead explains the offer.',
          },
        ],
      },
      {
        id: 'single-message-from-offer',
        heading: 'Turning a public product offer into a single message',
        blocks: [
          {
            type: 'p',
            text: 'A landing page can explain six features, a pricing matrix, and an FAQ. A short video ad cannot. Pick one angle per cut: either show how the workflow looks in motion, contrast the slow manual step against the clean screen, or answer the single objection buyers raise first.',
          },
          {
            type: 'p',
            text: 'On the Marketio concept sample ad on our Demos page, the entire piece orbits one crisp pipeline promise instead of cramming every marketing feature into thirty seconds. Viewers remember one sharp idea; they forget a bulleted brochure read aloud quickly.',
          },
          {
            type: 'p',
            text: 'If you have multiple buyer personas — say, founders comparing pricing versus technical leads inspecting architecture — do not blend both arguments into one muddled voiceover. Keep the brief focused on one persona and spin up a clean second cut later that reuses the same UI visuals and brand components with a sharper hook for the second audience.',
          },
        ],
      },
      {
        id: 'accurate-claims-and-labels',
        heading: 'Keeping claims accurate and labelling concept work honestly',
        blocks: [
          {
            type: 'p',
            text: 'Speed makes it tempting to let generated scripts exaggerate. Resist invented percentages ("Save 10 hours a week!", "Boost conversions 3×!") unless you have audited, defensible source data you can show if asked. Unverified claims erode trust quickly and violate ad platform policies.',
          },
          {
            type: 'ul',
            items: [
              'Show real UI flows, real product photos, or clearly marked illustrative UI.',
              'If a demo uses sample brands, simulated replies, or mock dashboards, label it "Concept sample" or "Simulated demo" visibly.',
              'Keep disclaimers concise and readable — honesty reads as confidence, not weakness.',
              'Confirm every price, feature flag, and turnaround window still matches your live site on the day you publish.',
            ],
          },
        ],
      },
      {
        id: 'reviewing-hooks-pacing-close',
        heading: 'Reviewing hooks, pacing, and the closing line',
        blocks: [
          {
            type: 'p',
            text: 'Read the generated script aloud with a stopwatch before recording voiceover or building animations. Anything that feels awkward in your own mouth will sound even stiffer from a neural voice.',
          },
          {
            type: 'table',
            caption: 'Fast editorial pass before moving from script to render',
            headers: ['Element', 'Weak version', 'Stronger direction'],
            rows: [
              ['Hook (0–3s)', '"In today’s competitive market, leads slip through cracks."', 'Name the exact broken step: "Enquiries sit unread for hours."'],
              ['Pacing', 'Dense 22-word sentences with stacked clauses', 'Short 6–12 word beats paired with one clear visual cut'],
              ['Sound design', 'Loud continuous music overpowering voiceover', 'Ducked music bed + subtle beat-synced UI pops and whooshes'],
              ['Closing line', '"Visit us, follow us, call us, or check our pricing!"', 'One clean action + short URL or direct button target'],
            ],
          },
          {
            type: 'callout',
            label: 'Pronunciation check',
            text: 'Listen specifically for product names, acronyms, and regional terms before approving the final audio master. Fixing a phonetic cue inside TTS input takes thirty seconds and prevents an awkward misread from running across every paid impression.',
          },
        ],
      },
      {
        id: 'dual-exports-one-script',
        heading: 'Exporting vertical and landscape cuts from one script',
        blocks: [
          {
            type: 'p',
            text: 'Do not crop a finished 16:9 video down the middle to force a 9:16 Reel — important labels and headlines will slice right off the sides. Instead, lock one master script and voiceover track, then lay out two dedicated compositions inside your renderer: 1080×1920 for mobile feeds and 1920×1080 for website embeds, YouTube, and LinkedIn desktop.',
          },
          {
            type: 'p',
            text: 'Shared tokens (palette, fonts, pacing beats, and audio master) keep both exports unmistakable as the same campaign while giving every frame proper margins, readable type scale, and uncluttered whitespace.',
          },
          {
            type: 'code',
            label: 'Dual-format export spec checklist',
            lang: 'text',
            code: `Vertical (Reels / Shorts / TikTok)
- Resolution: 1080×1920 (9:16), 30 fps, H.264 MP4 + AAC audio
- Safe zone:  160 px top, 300 px bottom, 140 px right, 72 px left
- Poster:     Crisp WebP first frame with headline already visible

Landscape (Website embed / YouTube / LinkedIn)
- Resolution: 1920×1080 (16:9), 30 fps, H.264 MP4 + AAC audio
- Layout:     Product/UI visual beside headline (never stretched vertical)
- Poster:     Dedicated 16:9 WebP thumbnail matching page background`,
          },
        ],
      },
      {
        id: 'ad-review-questions',
        heading: 'Five questions to ask when reviewing your first draft cut',
        blocks: [
          {
            type: 'p',
            text: 'Give concise, actionable notes on the first cut instead of vague feedback like "Make it pop more." These five checks catch the highest-impact issues in one review round.',
          },
          {
            type: 'ol',
            items: [
              'Does the opening frame communicate the topic with sound off inside two seconds?',
              'Is every single claim, feature label, and number verified against your real public offer?',
              'Are transitions smooth and motivated by the spoken beat, with zero stray visual flashes or overlapping text?',
              'Can a viewer comfortably read every caption inside Reels or Shorts safe zones on a small phone screen?',
              'Does the final card leave generous breathing room around the logo, offer, and single call to action?',
            ],
          },
          {
            type: 'p',
            text: 'Once those five answers are yes, ship the vertical and landscape exports and test them cleanly against real viewers rather than rewriting the script endlessly in a vacuum.',
          },
        ],
      },
    ],
    service: {
      href: '/services/video-creation/',
      label: 'Video Creation',
      pitch: 'Want studio-grade vertical and landscape ad cuts built with your real offer, locked pronunciation, and clean sound mix?',
    },
    demo: {
      href: '/demos/#marketio-ad',
      label: 'Marketio pipeline ad',
      note: 'Concept sample demonstrating single-message scripting, studio audio mix, and dual-format exports.',
    },
    relatedSlugs: ['turn-product-photo-into-vertical-video-ad', 'whatsapp-lead-bot-vs-manual-replies'],
  },
  {
    number: '06',
    slug: 'whatsapp-lead-bot-vs-manual-replies',
    title: 'When you need a WhatsApp lead bot instead of faster manual replies',
    seoTitle: 'WhatsApp Lead Bot vs Manual Replies | Smesh.dev',
    description:
      'Decide objectively between manual WhatsApp replies and a structured WhatsApp lead bot: repeat questions, off-hours delays, owner alerts, and safe handoffs.',
    category: 'WhatsApp & Leads',
    audience: 'Service businesses that receive repeated questions on WhatsApp.',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-26',
    readingMinutes: 6,
    tags: ['WhatsApp bots', 'lead qualification', 'automation', 'customer enquiries', 'operations'],
    ogSlug: 'blog-whatsapp-lead-bot-vs-manual-replies',
    ogTheme: 'cream',
    ogPose: 'welcome',
    ogHeadline: 'Bot for repeats. *Human for nuance.*',
    shortAnswer:
      'You need a WhatsApp lead bot when the same factual questions repeat daily, replies stall during off-hours or peak work blocks, and you waste time re-reading messy chats to find qualified buyers — provided sensitive quotes, complaints, and unusual requests still route straight to a human.',
    keyTakeaways: [
      'If you only receive a handful of unique, high-trust enquiries a week, saved quick-replies beat building a bot.',
      'A good bot captures context in two or three short questions, never a ten-field interrogation.',
      'Owner alerts should arrive as structured one-screen summaries, not raw transcripts to scroll through.',
      'Always keep a clean "talk to a person" escape path inside the flow.',
    ],
    sections: [
      {
        id: 'signs-manual-replies-lose-enquiries',
        heading: 'Signs that manual replies are losing enquiries',
        blocks: [
          {
            type: 'p',
            text: 'Not every business needs an automated WhatsApp assistant on day one. WhatsApp Business already offers free greeting messages and quick replies, and for low-volume consulting where every lead is unique, a real person typing back quickly is unbeatable.',
          },
          {
            type: 'p',
            text: 'A custom lead bot earns its keep once clear operational signals show up week after week:',
          },
          {
            type: 'ul',
            items: [
              'You copy-paste the exact same answers on location, pricing floors, hours, and booking links dozens of times a week.',
              'Enquiries arrive late at night, across different timezones, or while you are deep in delivery work — and wait hours for a first reply.',
              'Serious buyers mix inside the same unread pile as spam, price shoppers, and incomplete "Hi" messages.',
              'Two people share one phone number and occasionally forget who already replied or promised a callback.',
            ],
          },
        ],
      },
      {
        id: 'questions-bot-can-answer',
        heading: 'Which questions a bot can answer safely',
        blocks: [
          {
            type: 'p',
            text: 'Keep the automated scope narrow and boring. Safety comes from limiting answers to verified facts that rarely change mid-conversation.',
          },
          {
            type: 'table',
            caption: 'Safe automated replies vs human-only conversations',
            headers: ['Safe for the WhatsApp bot', 'Keep with a human'],
            rows: [
              ['Published starting prices & service list', 'Custom project estimates or bulk discounts'],
              ['Opening hours, timezone, and service regions', 'Complaints, delays, or billing disputes'],
              ['Typical turnaround windows and required brief details', 'Legal, contract, or NDA questions'],
              ['Sharing demo links, booking links, or location pins', 'Final payment verification and custom invoices'],
              ['Collecting name, goal, and rough timeline', 'Sensitive or emotionally charged threads'],
            ],
          },
        ],
      },
      {
        id: 'qualifying-questions-without-annoyance',
        heading: 'Qualifying questions that help without annoying customers',
        blocks: [
          {
            type: 'p',
            text: 'People abandon WhatsApp bots when they feel like filling out a government tax form one text bubble at a time. Ask at most two or three light questions that directly affect your next reply — and explain briefly why you are asking.',
          },
          {
            type: 'ol',
            items: [
              'Goal: "Which service or product are you looking into?" (accept natural free text or 3–4 short button options).',
              'Context or scale: one short detail relevant to your business (for example, rough project scope, city, or quantity).',
              'Timing or preference: "Are you hoping to start soon, or just comparing options for later?"',
            ],
          },
          {
            type: 'p',
            text: 'Stop there. Once you have those three facts, thank them clearly, confirm when a human will review the details, and send the booking link if appropriate.',
          },
          {
            type: 'p',
            text: 'Accept free-text replies gracefully even if you show numbered choices or quick-reply buttons. Real customers constantly reply with voice notes or combine three answers into one paragraph ("Hey I need a SaaS MVP in 3 weeks, budget around 3k, can we talk Friday?"). A well-grounded model extracts all three fields in one pass instead of robotically forcing the user to "Please reply with 1, 2, or 3."',
          },
        ],
      },
      {
        id: 'useful-owner-alert',
        heading: 'What a useful owner alert should contain',
        blocks: [
          {
            type: 'p',
            text: 'A bot that simply forwards fifteen raw chat notifications defeats its own purpose. Format every qualified handoff into a compact alert you can scan in five seconds between tasks:',
          },
          {
            type: 'code',
            label: 'Compact owner handoff summary',
            lang: 'text',
            code: `NEW QUALIFIED LEAD — WhatsApp
Name / Number:  [Contact name · +92 ...]
Topic:          MVP Sprint (Web app with login + dashboard)
Key details:    Needs v1 before launch event; has wireframes ready
Urgency:        High · wants a scoping call this week
Status:         Bot paused · awaiting human reply
Quick action:   [Open chat]  [Mark booked]  [Snooze]`,
          },
          {
            type: 'callout',
            label: 'Pause rule',
            text: 'The moment a human steps into the thread, pause automated replies for that contact automatically so the bot never talks over you while you are negotiating.',
          },
        ],
      },
      {
        id: 'keeping-human-handoff',
        heading: 'Keeping a human handoff for edge cases',
        blocks: [
          {
            type: 'p',
            text: 'Also remember platform reality: production automated sending runs through the official WhatsApp Business Platform API, follows Meta’s messaging window and opt-in rules, and carries per-conversation platform pricing separate from engineering cost. Build clean retry guards, duplicate-webhook protection (idempotency keys), and explicit opt-out handling ("STOP") right from day one.',
          },
          {
            type: 'p',
            text: 'When built cleanly with your own code and owned webhook service, you avoid fragile drag-and-drop tangles, keep full visibility into every logged decision, and own the entire assistant outright.',
          },
          {
            type: 'p',
            text: 'Before switching real ad traffic onto a new WhatsApp assistant, run a small internal QA script covering twenty realistic messages: polite buyers, rushed one-liners, typos, voice-style run-on sentences, off-hours enquiries, discount requests, and angry complaints. Verify that every single safe question returns an accurate grounded answer and every edge case flips the thread into human handoff mode without leaking raw system prompts.',
          },
          {
            type: 'ol',
            items: [
              'Signature verification: validate the webhook HMAC header on every incoming request before parsing payload data.',
              'Idempotency: store incoming message IDs so retried platform webhooks never send duplicate replies to the same buyer.',
              'Human-takeover state: track an explicit conversation mode (bot_active vs human_assigned) with timestamp expiry.',
              'Structured logging: keep enough redacted metadata to debug wrong classifications without hoarding unnecessary private data.',
            ],
          },
        ],
      },
      {
        id: 'when-to-wait',
        heading: 'When waiting and keeping manual replies is the smarter move',
        blocks: [
          {
            type: 'p',
            text: 'Good engineering advice also tells you when not to build yet. Hold off on a custom WhatsApp lead bot and stick with clean manual workflows if any of these describe your business today:',
          },
          {
            type: 'ul',
            items: [
              'You handle fewer than a handful of new enquiries per week and every conversation requires custom discovery.',
              'Your offer, prices, or turnaround times change every few days — updating a live automated flow before your offer stabilizes wastes engineering effort.',
              'You have not written down your standard FAQ answers yet. Start by saving five crisp quick-replies inside WhatsApp Business and notice which questions actually repeat for two weeks.',
              'Every customer prefers a phone call or long voice note right from message one rather than quick structured triage.',
            ],
          },
          {
            type: 'p',
            text: 'Once your core questions stabilize and repeat volume genuinely costs you hours or delayed bookings, turning those proven manual replies into a clean, owned bot takes far less guesswork.',
          },
        ],
      },
    ],
    service: {
      href: '/services/ai-automation-whatsapp-bots/',
      label: 'AI Automation & WhatsApp Bots',
      pitch: 'Need a reliable WhatsApp assistant with strict fact grounding, human pause controls, and structured owner alerts — in code you own?',
    },
    demo: {
      href: '/demos/#auto-lead-walkthrough',
      label: 'Auto lead-handling walkthrough',
      note: 'Step-by-step concept walkthrough showing enquiry capture, qualification, and owner notification.',
    },
    relatedSlugs: ['ai-customer-enquiry-replies-human-handoff', 'internal-ops-console-what-to-replace-first'],
  },
  {
    number: '07',
    slug: 'internal-ops-console-what-to-replace-first',
    title: 'What an internal operations console should replace first',
    seoTitle: 'Internal Ops Console: What to Replace First | Smesh.dev',
    description:
      'Choose the first workflow for an internal ops console: spot costly spreadsheet handoffs, plan role permissions and audit trails, and roll out cleanly.',
    category: 'Internal Tools',
    audience: 'Operations managers running daily work across spreadsheets and chat threads.',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    readingMinutes: 7,
    tags: ['internal tools', 'operations console', 'audit trail', 'RBAC', 'custom software'],
    ogSlug: 'blog-internal-ops-console-what-to-replace-first',
    ogTheme: 'navy',
    ogPose: 'working',
    ogHeadline: 'Replace *one painful handoff* first.',
    shortAnswer:
      'An internal operations console should first replace the single most repeated, error-prone manual handoff — typically copying orders, approvals, or client requests between spreadsheets and chat threads — with clear role permissions, operator-focused screens, and an audit trail before you attempt to replace every back-office process at once.',
    keyTakeaways: [
      'Spreadsheets are great for exploration and ad-hoc math; they break when multiple people mutate live operational state simultaneously.',
      'Target the handoff with the highest weekly repetition or costliest mistake — not the flashiest executive chart.',
      'Build role boundaries and change history into your database schema on day one, because retrofitting them later is painful.',
      'Run the new console in parallel for one workflow before migrating adjacent departments.',
    ],
    sections: [
      {
        id: 'finding-costliest-handoff',
        heading: 'Finding the handoff that costs the most time each week',
        blocks: [
          {
            type: 'p',
            text: 'When teams ask for a "full custom ERP" or "all-in-one internal dashboard," the project usually stalls under its own weight. Instead, sit beside the person running daily operations for an hour and trace every place a record gets copied from one window to another.',
          },
          {
            type: 'p',
            text: 'Score your candidate workflows on three simple criteria: how many times it runs each week, how often a copy-paste mistake or missed message happens, and how many people touch the same record before it finishes.',
          },
          {
            type: 'table',
            caption: 'Common manual bottlenecks and the thin console view that replaces them',
            headers: ['Manual pattern today', 'Failure mode', 'First console screen to build'],
            rows: [
              ['Orders typed from WhatsApp into a shared Sheet', 'Missed edits, duplicate entries, wrong statuses', 'Inbox-to-order intake queue with strict status transitions'],
              ['Approvals buried inside long email/chat threads', 'Nobody knows who signed off or when', 'Pending approvals list with Approve / Reject + comment'],
              ['Inventory & dispatch tracked in separate tabs', 'Tabs drift out of sync by end of day', 'Single source-of-truth ledger with stock adjustment reasons'],
              ['Client onboarding split across docs and checklists', 'Forgotten access steps delay kickoff', 'Project checklist board with owner assignments & blockers'],
            ],
          },
        ],
      },
      {
        id: 'roles-and-permissions',
        heading: 'Deciding which data needs roles and permissions',
        blocks: [
          {
            type: 'p',
            text: 'One big flaw of shared spreadsheets is all-or-nothing access: either someone cannot open the file, or they can accidentally delete an entire column of historical records. A small, clean role model solves this immediately without complex enterprise policy engines.',
          },
          {
            type: 'ul',
            items: [
              'Operator / Staff: create and advance assigned records, add notes, upload proof — cannot delete history or change pricing rules.',
              'Manager / Reviewer: approve exceptions, reassign queues, inspect audit logs, and export summaries.',
              'Admin / Owner: manage user accounts, integration keys, role assignments, and core reference tables.',
            ],
          },
          {
            type: 'p',
            text: 'Enforce permissions on the server API and database queries, never just by hiding buttons in the frontend UI. A hidden button is a convenience; server-side checks are security.',
          },
          {
            type: 'p',
            text: 'Pair role checks with explicit status transition rules inside your API layer. An order should move cleanly from pending → confirmed → packed → dispatched, rather than allowing arbitrary dropdown jumps straight from pending to refunded without a recorded reason. Tight state machines prevent silent data corruption far more reliably than team training memos.',
          },
        ],
      },
      {
        id: 'screens-around-daily-tasks',
        heading: 'Designing screens around the operator’s daily tasks',
        blocks: [
          {
            type: 'p',
            text: 'Executives love big KPI summary tiles; operators spend eight hours processing a queue. Make the default home screen the actual work list — filtered cleanly by status, owner, and urgency — with keyboard-friendly actions and zero extra clicks to inspect context.',
          },
          {
            type: 'ul',
            items: [
              'Put the next valid action where the eye already lands (for example, "Mark Packed" or "Request Info").',
              'Show only the fields needed to make the decision on the row; move secondary metadata into a detail drawer.',
              'Validate inputs strictly on submit so typos and missing references fail loudly instead of polluting records silently.',
              'Design for calm mobile triage too if managers approve items away from a desk.',
            ],
          },
        ],
      },
      {
        id: 'audit-trail-sensitive-changes',
        heading: 'Keeping an audit trail on sensitive changes',
        blocks: [
          {
            type: 'p',
            text: 'Whenever money, status overrides, inventory counts, or customer records change, append an immutable event row. You do not need heavy observability infrastructure to get huge operational clarity — a single append-only table covers most teams cleanly.',
          },
          {
            type: 'code',
            label: 'Minimal append-only audit event schema (SQL)',
            lang: 'sql',
            code: `CREATE TABLE audit_events (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id    uuid NOT NULL,
  entity_type text NOT NULL,        -- e.g. 'order', 'approval'
  entity_id   uuid NOT NULL,
  action      text NOT NULL,        -- e.g. 'status_changed', 'amount_edited'
  before_data jsonb,
  after_data  jsonb,
  reason      text,
  created_at  timestamptz NOT NULL DEFAULT now()
);`,
          },
          {
            type: 'callout',
            label: 'Operational payoff',
            text: 'When an order ships late or a price looks wrong, nobody wastes an hour blaming Slack messages. Open the record timeline and see who changed what, from which value, when, and why.',
          },
        ],
      },
      {
        id: 'rolling-out-one-workflow',
        heading: 'Rolling out one workflow before adding the next',
        blocks: [
          {
            type: 'p',
            text: 'Pick a realistic switchover date for that first single workflow, keep the old spreadsheet read-only as a safety reference for one week, and sit with operators during their first real shifts. Rough edges show up immediately: a missing filter, an awkward button label, or an edge-case status you can refine in a day.',
          },
          {
            type: 'p',
            text: 'Once that queue runs smoothly without anyone drifting back to chat threads, pick the second highest-friction handoff and extend the same clean data model. Building custom internal tools slice by slice keeps adoption high, budgets predictable, and ownership completely in your hands.',
          },
          {
            type: 'p',
            text: 'Before decommissioning the old spreadsheet completely, export one clean final snapshot with the cutover date in the filename and confirm your new database runs automated daily backups with a tested restore path. Backups only count once you have actually restored one onto a staging copy.',
          },
        ],
      },
      {
        id: 'architecture-checklist',
        heading: 'Practical engineering checklist before building your first internal screen',
        blocks: [
          {
            type: 'p',
            text: 'Keep the architecture straightforward so your team can maintain or extend the console years from now without specialist overhead.',
          },
          {
            type: 'ol',
            items: [
              'Normalize only the core entities that operators actually mutate (orders, approvals, customers, audit events) rather than over-abstracting hypothetical modules.',
              'Index status, owner, and created_at columns from day one so the primary daily queue stays fast even after tens of thousands of records.',
              'Return actionable error messages when validation fails (for example, "Reason required when rejecting an approval") instead of generic failure codes.',
              'Give managers a clean CSV export button on filtered lists — teams love keeping portable snapshots for accounting without weakening database integrity.',
              'Document ownership clearly: who manages user access, where backups live, and how to redeploy from your owned repository.',
            ],
          },
        ],
      },
    ],
    service: {
      href: '/services/ops-consoles-custom-tools/',
      label: 'Internal Ops Consoles & Custom Tools',
      pitch: 'Tired of juggling spreadsheets, missed chat approvals, and fragile workarounds? Let’s scope the first high-leverage console screen.',
    },
    demo: {
      href: '/demos/#before-after',
      label: 'Before / after design slider',
      note: 'See how clutter drops away when a screen is designed around one operator task.',
    },
    relatedSlugs: ['ai-customer-enquiry-replies-human-handoff', 'what-14-day-mvp-should-include'],
  },
];
