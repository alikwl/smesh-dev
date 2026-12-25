export const site = {
  name: 'Smesh.dev',
  legalName: 'Smesh.dev',
  url: 'https://smesh.dev',
  title: 'Smesh.dev — Independent Software & AI Studio',
  description:
    'Smesh.dev is the independent software and AI studio of Haider Ali. Web apps, AI products, custom tools, and 14-day MVPs with 100% code ownership.',
  email: 'ali.kwl@live.com',
  founder: 'Haider Ali',
  role: 'Founder & Product Engineer',
  location: 'Khanewal, Pakistan',
  promise: '100% code ownership. You work directly with the engineer.',
  ogImage: 'https://smesh.dev/og-image.png',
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

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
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
      'Send a project brief from the contact page. Include the product, users, timeline, and constraints. Haider replies with a scoped next step — usually an architecture call or a 14-day sprint plan.',
  },
] as const;
