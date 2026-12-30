export type DemoKind = 'scope' | 'video' | 'lead' | 'whatsapp' | 'agent' | 'ops';

export interface ServicePage {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle?: string;
  kicker: string;
  group: 'Build' | 'Grow';
  headline: string;
  headlineEm: string;
  summary: string;
  problem: { title: string; body: string; pains: string[] };
  outcome: { title: string; body: string; points: string[] };
  audience: string[];
  deliverables: string[];
  process: { title: string; body: string; ui: string }[];
  timeline: string;
  price: string;
  priceNote: string;
  preview: {
    video?: { src: string; poster: string; label: string };
    cards: { label: string; title: string; lines: string[] }[];
  };
  demo: DemoKind;
  mascot: { image: string; line: string };
  faqs: { question: string; answer: string }[];
}

export const services: ServicePage[] = [
  {
    slug: 'web-apps-saas',
    title: 'Web Apps & SaaS',
    shortTitle: 'Web Apps & SaaS',
    kicker: 'Product platforms',
    group: 'Build',
    headline: 'A SaaS product your customers can log into, and your team can',
    headlineEm: 'own.',
    summary:
      'Multi-tenant web applications with typed APIs, authenticated workspaces, billing-ready architecture, and a repository handed over in full.',
    problem: {
      title: 'The product works in the demo, then breaks when real teams sign up.',
      body: 'Many SaaS builds start as a prototype: one user, one table, no roles. The moment a second company joins, data leaks between accounts, permissions get patched by hand, and nobody can safely change the code.',
      pains: [
        'Customer data is not separated by workspace or organisation',
        'Roles and permissions were added after the fact',
        'The original developer is the only person who understands the code',
      ],
    },
    outcome: {
      title: 'A production web app with clear tenancy, roles, and a clean handoff.',
      body: 'You get an authenticated product with a data model designed around tenant isolation, typed contracts between the interface and the backend, and documentation so your team can keep building.',
      points: [
        'Workspaces, roles, and permissions designed from day one',
        'A repository, environment map, and architecture notes in your name',
        'Milestone builds you can open and review every week',
      ],
    },
    audience: [
      'Founders launching a subscription product',
      'Operators replacing spreadsheets with a customer portal',
      'Teams with a prototype that needs to become production software',
    ],
    deliverables: [
      'Product architecture and data model',
      'Authenticated app shell and role-aware navigation',
      'Tenant-safe Postgres schema with row-level security policies',
      'Typed API contracts and validation',
      'Admin and customer workflows',
      'Billing-ready structure for plans and subscriptions',
      'CI pipeline, migrations, and deployment notes',
      'Repository, environment map, and handoff session',
    ],
    process: [
      { title: 'Scope the product', body: 'Users, roles, core workflow, and the first release boundary.', ui: 'Roles · workflow · release' },
      { title: 'Design the data', body: 'Tenancy, schema, and access policies written before screens.', ui: 'org → workspace → member' },
      { title: 'Build in milestones', body: 'Working software lands in a shared repository each week.', ui: 'Weekly reviewable builds' },
      { title: 'Launch and hand off', body: 'Deployment, environment map, and a walkthrough with your team.', ui: '100% code ownership' },
    ],
    timeline: '4–8 weeks, depending on roles, billing, and integrations',
    price: 'Starting from $4,500',
    priceNote: 'Fixed quote after the free scoping call.',
    preview: {
      cards: [
        { label: 'Concept sample', title: 'Workspace dashboard', lines: ['Northwind Studio · Admin', 'Members · 3 roles', 'Projects · Active'] },
        { label: 'Concept sample', title: 'Tenant access policy', lines: ['workspace_id = current workspace', 'read: members', 'write: admins'] },
      ],
    },
    demo: 'scope',
    mascot: {
      image: '/images/mascot-hero.webp',
      line: 'If a second customer can see the first customer\'s data, it is not a SaaS yet. It is a shared spreadsheet with a login screen.',
    },
    faqs: [
      { question: 'How much does a web app or SaaS build cost?', answer: 'Full web app and SaaS builds start from $4,500. The exact price depends on roles, billing, and integrations, and is fixed in a written quote after the free scoping call.' },
      { question: 'How long does a SaaS build take?', answer: 'Most web app and SaaS builds take 4–8 weeks, depending on roles, billing, and integrations.' },
      { question: 'Do I own the code?', answer: 'Yes. You receive 100% code ownership, including the repository, environment map, and a handoff walkthrough.' },
      { question: 'Can you continue an existing prototype?', answer: 'Yes. The first step is an architecture read: what to keep, what to harden, and what to replace before more features are added.' },
    ],
  },
  {
    slug: 'ai-products-agents',
    title: 'AI Products & Agents',
    shortTitle: 'AI Products & Agents',
    kicker: 'Grounded systems',
    group: 'Build',
    headline: 'AI features that answer from your sources, and say so when they',
    headlineEm: 'cannot.',
    summary:
      'AI products and agents that retrieve from your own documents, cite evidence, refuse when unsupported, and ship behind evaluation checks.',
    problem: {
      title: 'A chatbot that sounds confident is not the same as one that is correct.',
      body: 'Generic AI demos answer everything, including questions your business cannot support. When a customer gets a wrong price, policy, or instruction, the trust cost lands on you.',
      pains: [
        'Answers are not tied to your real documents or data',
        'No way to test whether the assistant is accurate before launch',
        'Costs and response times are unknown until the bill arrives',
      ],
    },
    outcome: {
      title: 'An assistant grounded in your sources, with checks you can read.',
      body: 'You get an AI feature that retrieves relevant passages, cites where an answer came from, and declines when the sources do not support an answer. An evaluation set shows how it behaves before real users see it.',
      points: [
        'Answers cite the source passages they rely on',
        'An evaluation set for faithfulness and refusal',
        'Logging, fallbacks, and a cost and latency budget',
      ],
    },
    audience: [
      'Teams building an internal knowledge assistant',
      'Products adding a customer-facing copilot',
      'Operators who want agents to complete a defined task, with review',
    ],
    deliverables: [
      'Source inventory and retrieval design',
      'Chunking, embedding, and citation flow',
      'Evaluation set for faithfulness and refusal',
      'Product interface with grounded answers',
      'Guardrails, logging, and fallback paths',
      'Cost and latency budget',
      'Handoff of prompts, evals, and repository',
    ],
    process: [
      { title: 'Inventory sources', body: 'Which documents and data the assistant may use, and who may see them.', ui: 'Docs · policies · records' },
      { title: 'Design retrieval', body: 'How passages are split, found, and cited in each answer.', ui: 'Question → passages → citation' },
      { title: 'Evaluate', body: 'A test set checks faithfulness and correct refusals.', ui: 'Pass · refuse · review' },
      { title: 'Ship and hand off', body: 'The interface, prompts, evals, and repository are handed over.', ui: 'Prompts + evals + repo' },
    ],
    timeline: '3–6 weeks for a production slice with evaluations',
    price: 'Starting from $3,000',
    priceNote: 'Fixed quote after the free scoping call.',
    preview: {
      video: { src: '/media/ai-pipeline.mp4', poster: '/media/ai-pipeline-poster.webp', label: 'AI pipeline walkthrough' },
      cards: [
        { label: 'Concept sample', title: 'Grounded answer', lines: ['Source: Returns policy, section 3', 'Citation shown with the answer', 'Refuses if unsupported'] },
      ],
    },
    demo: 'agent',
    mascot: {
      image: '/images/mascot-console.webp',
      line: 'My favourite AI feature is the one that says "I don\'t know" when it doesn\'t. It saves everyone a very awkward email.',
    },
    faqs: [
      { question: 'How much does an AI product or agent cost?', answer: 'AI products and agents start from $3,000. The final price depends on sources, integrations, and evaluation needs, and is fixed after the free scoping call.' },
      { question: 'How long does an AI product take to build?', answer: 'A production slice with evaluations usually takes 3–6 weeks.' },
      { question: 'How do you stop the AI from making things up?', answer: 'Answers are retrieved from your own sources and shown with citations. When the sources do not support an answer, the assistant refuses or hands off to a person, and an evaluation set checks this behaviour before launch.' },
      { question: 'Do I own the prompts and evaluation set?', answer: 'Yes. Prompts, evaluation sets, and the repository are handed over with 100% ownership.' },
    ],
  },
  {
    slug: 'ops-consoles-custom-tools',
    title: 'Ops Consoles & Custom Tools',
    seoTitle: 'Ops Consoles & Custom Tools from $2,000',
    shortTitle: 'Ops Consoles & Custom Tools',
    kicker: 'Operator software',
    group: 'Build',
    headline: 'One console for the work your team runs from',
    headlineEm: 'spreadsheets.',
    summary:
      'Purpose-built consoles for queues, reviews, inventory, and approvals, with the permissions and audit trail behind every action.',
    problem: {
      title: 'The real workflow lives in five spreadsheets and a group chat.',
      body: 'Orders, approvals, and follow-ups get copied between files. Nobody is sure which version is current, who changed a status, or what is waiting on them today.',
      pains: [
        'Status updates are overwritten with no history',
        'Everyone can edit everything, or nobody can find anything',
        'Generic software forces the team to work around it',
      ],
    },
    outcome: {
      title: 'A console shaped around how your team actually works.',
      body: 'Queues, detail views, and actions match your process. Every state change is recorded, permissions follow roles, and exports are there when you need them.',
      points: [
        'A clear queue of what needs attention',
        'Role-based access and an audit log for every change',
        'Search, filters, saved views, and exports',
      ],
    },
    audience: [
      'Operations teams managing orders, requests, or approvals',
      'Agencies and studios tracking client work internally',
      'Businesses that outgrew shared spreadsheets',
    ],
    deliverables: [
      'Operator journey and permission matrix',
      'Queue, detail, and action surfaces',
      'Audit log for every state change',
      'Search, filters, and saved views',
      'CSV or API export where the team needs it',
      'Admin controls and recovery paths',
      'Training notes and repository handoff',
    ],
    process: [
      { title: 'Map the workflow', body: 'Who does what, in which order, and where work gets stuck.', ui: 'Roles · steps · handoffs' },
      { title: 'Design the console', body: 'Queues, detail views, and the actions each role can take.', ui: 'Queue → detail → action' },
      { title: 'Build with audit trail', body: 'Every change is logged with who, what, and when.', ui: 'Status changed · logged' },
      { title: 'Train and hand off', body: 'Training notes, repository, and a walkthrough for the team.', ui: 'Team ready · repo yours' },
    ],
    timeline: '2–5 weeks for a focused console',
    price: 'Starting from $2,000',
    priceNote: 'Fixed quote after the free scoping call.',
    preview: {
      cards: [
        { label: 'Concept sample', title: 'Review queue', lines: ['#1042 · Awaiting approval', '#1043 · In review', '#1044 · Ready to ship'] },
        { label: 'Concept sample', title: 'Audit log', lines: ['Status → Approved · Admin', 'Note added · Reviewer', 'Exported CSV · Admin'] },
      ],
    },
    demo: 'ops',
    mascot: {
      image: '/images/mascot-stand.webp',
      line: 'If your team says "check the latest version of the sheet", it is time for a console.',
    },
    faqs: [
      { question: 'How much does a custom ops console cost?', answer: 'Ops consoles and custom tools start from $2,000. The final price depends on workflows, roles, and integrations, and is fixed after the free scoping call.' },
      { question: 'How long does an ops console take?', answer: 'A focused console usually takes 2–5 weeks.' },
      { question: 'Can the console use our existing data?', answer: 'Yes. Existing spreadsheets or databases can be imported or connected during the build, after reviewing the data structure.' },
      { question: 'Can we track who changed what?', answer: 'Yes. An audit log records every state change, including who made it and when.' },
    ],
  },
  {
    slug: 'mvp-sprints',
    title: 'MVP Sprints',
    shortTitle: 'MVP Sprints',
    kicker: 'First release',
    group: 'Build',
    headline: 'A first release real users can use, scoped tightly and shipped',
    headlineEm: 'fast.',
    summary:
      'A tightly scoped first product with the core workflow, auth, and data, production-ready enough for real users and handed over as a complete repository.',
    problem: {
      title: 'Months pass, and the idea is still a pitch deck or a clickable mock.',
      body: 'Scope keeps growing before anything ships. By the time a first version exists, the budget is gone and nobody has learned how real users behave.',
      pains: [
        'Features pile up before the core workflow is proven',
        'Mockups look finished but cannot handle real sign-ups or data',
        'No clear date for a version users can actually try',
      ],
    },
    outcome: {
      title: 'A working first release with a clear scope and a fixed handover.',
      body: 'The sprint locks the smallest useful product, builds the core workflow with auth and data, and ends with a deployable app and the full repository.',
      points: [
        'Scope locked before build work starts',
        'Core workflow, auth, data, and error states included',
        'A deployable app and full repository at handoff',
      ],
    },
    audience: [
      'Founders validating a product with real users',
      'Teams that need a credible first version for early customers',
      'Builders with a prototype who need a production first release',
    ],
    deliverables: [
      'Scope lock and architecture at the start',
      'Core product workflow',
      'Auth, data model, and essential integrations',
      'QA pass, error states, and empty states',
      'Production deploy path',
      'README, environment map, and architecture notes',
      'Full repository ownership transfer',
    ],
    process: [
      { title: 'Lock the scope', body: 'The core workflow and release boundary are agreed in writing.', ui: 'One core workflow' },
      { title: 'Build the core', body: 'Auth, data, and the main workflow come first.', ui: 'Auth · data · workflow' },
      { title: 'Harden', body: 'QA pass, error states, empty states, and deploy path.', ui: 'Errors · empty states · deploy' },
      { title: 'Hand off', body: 'Repository, notes, and a walkthrough at the end of the sprint.', ui: 'Repository handed over' },
    ],
    timeline: '2–4 weeks from locked scope to repository handoff',
    price: 'Starting from $2,500',
    priceNote: 'Fixed quote after the free scoping call.',
    preview: {
      video: { src: '/media/sprint-progress.mp4', poster: '/media/sprint-progress-poster.webp', label: 'Sprint progress walkthrough' },
      cards: [
        { label: 'Concept sample', title: 'Sprint board', lines: ['Scope locked', 'Core workflow built', 'QA and handoff'] },
      ],
    },
    demo: 'scope',
    mascot: {
      image: '/images/mascot-hero.webp',
      line: 'An MVP is not a small version of everything. It is the whole version of the one thing users came for.',
    },
    faqs: [
      { question: 'How much does an MVP sprint cost?', answer: 'MVP sprints start from $2,500. The final price depends on the locked scope and is confirmed in writing after the free scoping call.' },
      { question: 'How long does an MVP sprint take?', answer: 'MVP sprints take 2–4 weeks from locked scope to repository handoff. A very tight scope can ship in about 14 days.' },
      { question: 'Is an MVP just a prototype?', answer: 'No. The sprint delivers a deployable app with the core workflow, auth, data, and error states, ready to put in front of real users.' },
      { question: 'What do I receive at the end?', answer: 'A deployable app, the full repository, README, environment map, architecture notes, and a walkthrough.' },
    ],
  },
  {
    slug: 'video-creation',
    title: 'Video Creation',
    shortTitle: 'Video Creation',
    kicker: 'Brand and product video',
    group: 'Grow',
    headline: 'Short videos that explain your offer before the viewer',
    headlineEm: 'scrolls away.',
    summary:
      'Brand ads, e-commerce product ads, service explainers, and kinetic Reels, scripted around one offer and delivered in the formats you publish.',
    problem: {
      title: 'People see your product, but they do not understand why it matters.',
      body: 'Static posts and generic clips rarely explain the offer in the first seconds. Filming, editing, and resizing for every platform takes time most small teams do not have.',
      pains: [
        'The first seconds do not say what the product does',
        'Videos are missing captions, so silent viewers miss the message',
        'Each platform needs a different size, and resizing is manual',
      ],
    },
    outcome: {
      title: 'A clear, on-brand video in every format you need.',
      body: 'Each video is scripted around one offer, built with kinetic type and product visuals, captioned, and exported for vertical, square, and landscape placements.',
      points: [
        'A script built around one clear message',
        'Captions and an optional synthetic voiceover',
        'Vertical, square, and landscape exports plus source files',
      ],
    },
    audience: [
      'E-commerce shops launching or promoting products',
      'Service businesses that need a clear explainer',
      'Founders who want consistent Reels and short ads',
    ],
    deliverables: [
      'Brand ads for launches and campaigns',
      'E-commerce product ads',
      'Service explainers',
      'Kinetic Reels for social platforms',
      'Script and storyboard for approval',
      'Captions and optional synthetic voiceover',
      '9:16, 1:1, 4:5, and 16:9 exports',
      'Source files handed over',
    ],
    process: [
      { title: 'Brief', body: 'The offer, audience, and where the video will run.', ui: 'Offer · audience · platform' },
      { title: 'Script and storyboard', body: 'A beat-by-beat plan you approve before production.', ui: 'Hook → value → call to action' },
      { title: 'Produce', body: 'Motion, type, product visuals, captions, and sound.', ui: 'Kinetic type + captions' },
      { title: 'Deliver', body: 'Exports in each ratio, plus the source files.', ui: '9:16 · 1:1 · 4:5 · 16:9' },
    ],
    timeline: '3–5 days for a single short video',
    price: 'Starting from $450',
    priceNote: 'Fixed quote after the free scoping call.',
    preview: {
      video: { src: '/media/studio-reel.mp4', poster: '/media/studio-reel-poster.webp', label: 'Studio motion sample' },
      cards: [
        { label: 'Concept sample', title: 'Product ad storyboard', lines: ['Beat 1 · Hook', 'Beat 2 · Product detail', 'Beat 3 · Offer and call to action'] },
      ],
    },
    demo: 'video',
    mascot: {
      image: '/images/mascot-stand.webp',
      line: 'Most people watch with the sound off. If the captions cannot sell it, the music will not either.',
    },
    faqs: [
      { question: 'How much does a video cost?', answer: 'Video creation starts from $450 for a single short video. Longer videos or multiple versions are quoted after the free scoping call.' },
      { question: 'How long does a video take?', answer: 'A single short video usually takes 3–5 days, including script approval and revisions.' },
      { question: 'Which video formats do you deliver?', answer: 'Videos can be exported in 9:16 vertical, 1:1 square, 4:5 portrait, and 16:9 landscape, with captions and source files.' },
      { question: 'What kinds of videos do you create?', answer: 'Brand ads, e-commerce product ads, service explainers, and kinetic Reels.' },
    ],
  },
  {
    slug: 'auto-lead-handling',
    title: 'Auto Lead Handling',
    shortTitle: 'Auto Lead Handling',
    kicker: 'Capture and routing',
    group: 'Grow',
    headline: 'Every enquiry captured, qualified, and sent to you the moment it',
    headlineEm: 'arrives.',
    summary:
      'Instant lead capture, qualification, routing, and instant email or WhatsApp notifications, so no enquiry waits in an inbox.',
    problem: {
      title: 'Leads arrive, then sit unanswered until someone checks the inbox.',
      body: 'Website forms that only open an email app, messages spread across channels, and no alert when a serious buyer writes in. By the time you reply, the person has often moved on.',
      pains: [
        'Form submissions are not stored or confirmed reliably',
        'Every enquiry looks the same, so urgent ones are missed',
        'Nobody is notified instantly when a new lead arrives',
      ],
    },
    outcome: {
      title: 'A lead flow that captures, sorts, and alerts without manual checking.',
      body: 'Each enquiry is saved, checked for spam, sorted by the answers you care about, and sent to the right person by email or WhatsApp, with a clear confirmation for the visitor.',
      points: [
        'Every lead stored in one place you can review',
        'Qualification questions that separate ready buyers from browsers',
        'Instant email or WhatsApp alerts to the owner',
      ],
    },
    audience: [
      'Service businesses that receive enquiries from their website',
      'Agencies and studios that reply to leads manually',
      'Teams that want leads routed to the right person',
    ],
    deliverables: [
      'Lead capture form with validation and a success screen',
      'Spam protection with honeypot, timing, and rate limits',
      'Lead storage you can review and export',
      'Qualification rules based on your questions',
      'Routing to the right owner or team',
      'Instant email and WhatsApp notifications',
      'Setup notes and handover',
    ],
    process: [
      { title: 'Capture', body: 'The form validates the enquiry and confirms receipt.', ui: 'Form → validated lead' },
      { title: 'Qualify', body: 'Answers such as service, budget, and timeline sort the lead.', ui: 'Service · budget · timeline' },
      { title: 'Route', body: 'The lead goes to the right owner or queue.', ui: 'Lead → right owner' },
      { title: 'Notify', body: 'An instant email or WhatsApp alert reaches you.', ui: 'Email + WhatsApp alert' },
    ],
    timeline: '1–2 weeks',
    price: 'Starting from $950',
    priceNote: 'Typical range $950–$1,200, fixed after the free scoping call.',
    preview: {
      cards: [
        { label: 'Concept sample', title: 'Lead inbox', lines: ['New · Website form · Qualified', 'New · WhatsApp · Needs review', 'Stored with timestamp'] },
        { label: 'Concept sample', title: 'Owner alert', lines: ['New qualified lead', 'Service and budget included', 'Reply on WhatsApp'] },
      ],
    },
    demo: 'lead',
    mascot: {
      image: '/images/mascot-console.webp',
      line: 'A lead that waits until Monday is often a lead that bought on Saturday.',
    },
    faqs: [
      { question: 'How much does auto lead handling cost?', answer: 'Auto lead handling starts from $950, with a typical range of $950–$1,200 depending on qualification rules, routing, and notification channels.' },
      { question: 'How long does it take to set up?', answer: 'Auto lead handling usually takes 1–2 weeks.' },
      { question: 'Where are leads stored?', answer: 'Leads are stored in a lead store you can review and export, and each new lead can also be sent to your email or WhatsApp.' },
      { question: 'How is spam handled?', answer: 'The form uses a hidden honeypot field, a minimum completion time, and rate limits to filter automated submissions.' },
    ],
  },
  {
    slug: 'ai-enquiry-assistant',
    title: 'AI Enquiry Assistant',
    seoTitle: 'AI Enquiry Assistant from $1,200',
    shortTitle: 'AI Enquiry Assistant',
    kicker: 'Conversations on autopilot',
    group: 'Grow',
    headline: 'A WhatsApp assistant that answers, books, and follows up while you',
    headlineEm: 'work.',
    summary:
      'A custom AI enquiry assistant for your website and WhatsApp that answers customer questions, handles bookings, and follows up, and alerts you when a conversation needs a person.',
    problem: {
      title: 'Customers message at all hours, and replies depend on who is free.',
      body: 'The same questions arrive again and again: price, availability, location, how to book. When replies are slow, customers ask someone else.',
      pains: [
        'Repeated questions take hours every week',
        'Bookings are arranged by hand across messages',
        'Follow-ups are forgotten once the chat goes quiet',
      ],
    },
    outcome: {
      title: 'Instant, consistent replies, with a person stepping in when needed.',
      body: 'The assistant answers common questions from your approved information, collects booking details, sends follow-ups, and hands the conversation to you when it needs judgement.',
      points: [
        'Answers based on your approved business information',
        'Booking details collected and confirmed in the chat',
        'Owner alerts and a clear handoff to a human',
      ],
    },
    audience: [
      'Clinics, salons, and studios that take bookings on WhatsApp',
      'Shops answering product and delivery questions',
      'Service businesses that want follow-ups sent automatically',
    ],
    deliverables: [
      'Customer enquiry handling from approved answers',
      'Booking flow that collects and confirms details',
      'Follow-up messages after an enquiry or booking',
      'Human handoff when the assistant is unsure',
      'Owner notification for qualified conversations',
      'Conversation log you can review',
      'Setup notes so you can update answers yourself',
    ],
    process: [
      { title: 'Collect answers', body: 'Your services, prices, hours, and booking rules.', ui: 'Approved answers only' },
      { title: 'Design the flow', body: 'Questions, booking steps, follow-ups, and handoff rules.', ui: 'Ask → answer → book' },
      { title: 'Build and test', body: 'The assistant is tested against real customer questions.', ui: 'Test conversations' },
      { title: 'Launch and hand off', body: 'Go live, with notes for updating answers.', ui: 'Owner alerts on' },
    ],
    timeline: '1–2 weeks',
    price: 'Starting from $1,200',
    priceNote: 'Fixed quote after the free scoping call.',
    preview: {
      cards: [
        { label: 'Concept sample', title: 'Booking chat', lines: ['Customer: Can I book Saturday?', 'Assistant: Saturday has 3 open slots', 'Booking request sent to owner'] },
      ],
    },
    demo: 'whatsapp',
    mascot: {
      image: '/images/mascot-stand.webp',
      line: 'I answer "Are you open on Sunday?" the same way every time. Politely, and without sighing.',
    },
    faqs: [
      { question: 'How much does an AI enquiry assistant cost?', answer: 'An AI enquiry assistant starts from $1,200. The final price depends on the number of flows, bookings, and integrations, and is fixed after the free scoping call.' },
      { question: 'How long does an AI enquiry assistant take to set up?', answer: 'Most AI enquiry assistant projects take 1–2 weeks.' },
      { question: 'What can the AI enquiry assistant handle?', answer: 'It can answer customer enquiries from your approved information, collect and confirm bookings, send follow-ups, and alert you when a conversation needs a person.' },
      { question: 'Can a person take over the conversation?', answer: 'Yes. When the assistant is unsure or the customer asks for a person, the conversation is handed to you with an owner alert.' },
    ],
  },
];
