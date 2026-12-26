export const site = {
  name: 'Smesh.dev',
  legalName: 'Smesh.dev',
  url: 'https://smesh.dev',
  title: 'Smesh.dev — Independent Software & AI Studio',
  description:
    'Smesh.dev is the independent software and AI studio of Haider Ali. Web apps, AI products, custom tools, and 14-day MVPs with 100% code ownership.',
  email: 'hello@smesh.dev',
  founder: 'Haider Ali',
  role: 'Founder & Product Engineer',
  location: 'Khanewal, Pakistan',
  promise: '100% code ownership. You work directly with the engineer.',
  ogImage: 'https://smesh.dev/images/og/home.png',
  socials: {
    linkedin: 'https://www.linkedin.com/in/rao-haiderali/',
    linkedinStudio: 'https://www.linkedin.com/company/smesh-dev/',
    x: 'https://x.com/Haider_Aly1',
    instagram: 'https://www.instagram.com/haidr_aly/',
    instagramStudio: 'https://www.instagram.com/smesh.dev/',
    threads: 'https://www.threads.com/@haidr_aly',
    threadsStudio: 'https://www.threads.com/@smesh.dev',
    pinterest: 'https://www.pinterest.com/smeshdevp/',
    github: 'https://github.com/alikwl',
  },
} as const;

export const contact = {
  whatsappDisplay: '+92 342 222 2752',
  whatsappUrl: 'https://wa.me/923422222752',
  email: 'hello@smesh.dev',
  bookingUrl: 'https://calendly.com/oxixxa/30min',
  responseTime: 'Replies within 4 business hours (PKT / UTC+5)',
} as const;

export const packages = [
  {
    id: 'video-ads',
    name: 'Video & Ad Production Sprint',
    price: '$450',
    timeline: '3–5 days',
    audience: 'Shops and founders who need a short brand, product, or explainer video.',
    deliverables: [
      'One short video, scripted around a single offer',
      'Captions and a synthetic voiceover',
      'Vertical and landscape exports',
      'Source files handed over',
    ],
  },
  {
    id: 'lead-bot',
    name: 'AI Automation & WhatsApp Lead Bot',
    price: '$1,200',
    timeline: '1–2 weeks',
    audience: 'Businesses that lose enquiries because replies are slow or manual.',
    deliverables: [
      'Instant reply and qualification flow',
      'Follow-up and booking handoff',
      'Owner notification when a lead is ready',
      'Setup notes so you can run it yourself',
    ],
  },
  {
    id: 'mvp',
    name: 'MVP & Product Sprint',
    price: '$2,500',
    timeline: '2–4 weeks',
    audience: 'Founders who need a production first release, not a clickable mock.',
    deliverables: [
      'Locked scope and architecture',
      'Core workflow, auth, and data',
      'Deployable app and repository',
      'Handoff walkthrough',
    ],
  },
  {
    id: 'saas',
    name: 'Full Web App / SaaS Build',
    price: '$4,500',
    timeline: '4–8 weeks',
    audience: 'Teams building a multi-user product with real data and roles.',
    deliverables: [
      'Product architecture and data model',
      'Authenticated app with role-aware flows',
      'Milestone builds in a shared repository',
      'Environment map and ownership transfer',
    ],
  },
] as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/demos/', label: 'Demos' },
  { href: '/process/', label: 'Process' },
  { href: '/#packages', label: 'Packages' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const faqs = [
  {
    question: 'Who actually builds the product?',
    answer:
      'Haider Ali designs, engineers, and ships the work. You work directly with the founder and product engineer — no account manager layer and no junior handoff.',
  },
  {
    question: 'Do I own the code?',
    answer:
      'Yes. Every engagement ends with 100% code ownership. The repository, infrastructure notes, and deployment path are handed over so your team can keep shipping without vendor lock-in.',
  },
  {
    question: 'What does Smesh.dev build?',
    answer:
      'Web apps and SaaS products, AI products and agents, internal operations consoles and custom tools, and 14-day production MVP sprints for founders who need a real first release.',
  },
  {
    question: 'How long does a typical engagement take?',
    answer:
      'A focused production MVP can ship in 14 days when scope is tight. Larger SaaS, AI, and internal platforms are scoped after architecture, then delivered in milestone builds with a working repository from week one.',
  },
  {
    question: 'How do you handle security and data access?',
    answer:
      'Production builds use typed contracts, authenticated APIs, and Postgres row-level security designed around tenant isolation. Access policies are reviewed before launch, and secrets stay out of the client.',
  },
  {
    question: 'Can you work with an existing codebase?',
    answer:
      'Yes. Engagements can start from a prototype, an internal tool, or a live product. The first step is an architecture read: what to keep, what to harden, and what to replace before more features land.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'You receive the repository, environment map, and a handoff walkthrough. Optional post-launch support covers fixes, observability, and the next product slice without taking ownership away from you.',
  },
  {
    question: 'How do we start?',
    answer:
      'Book a free 30-minute scoping call, or send a project brief from the contact page. Include the product, users, timeline, and constraints. Haider replies within 4 business hours (PKT / UTC+5) with a scoped next step.',
  },
] as const;
