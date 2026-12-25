export const services = [
  {
    id: 'web-apps',
    slug: 'web-apps-saas',
    title: 'Web Apps & SaaS',
    kicker: 'Product platforms',
    summary:
      'Multi-tenant web applications with typed APIs, authenticated workspaces, billing-ready architecture, and a repository your team can own.',
    audience:
      'Founders and operators who need a real product surface — customer dashboards, admin consoles, and the backend that keeps tenant data isolated.',
    timeline: '3–8 weeks depending on roles, billing, and integrations',
    engagement: 'Milestone build with weekly working software and a GitHub handoff',
    stack: ['Astro', 'Next.js', 'TypeScript', 'PostgreSQL', 'Row-level security', 'CI/CD'],
    deliverables: [
      'Product architecture and data model',
      'Authenticated app shell and role-aware navigation',
      'Tenant-safe Postgres schema with RLS policies',
      'Typed API contracts and validation',
      'Admin and customer workflows',
      'CI pipeline, migrations, and deployment notes',
      'Repository, environment map, and handoff session',
    ],
  },
  {
    id: 'ai-products',
    slug: 'ai-products-agents',
    title: 'AI Products & Agents',
    kicker: 'Grounded systems',
    summary:
      'AI features that retrieve from your sources, cite evidence, fail closed when unsupported, and ship behind evaluation checks rather than a demo prompt.',
    audience:
      'Teams adding copilots, internal knowledge products, or customer-facing assistants that must stay factual and auditable.',
    timeline: '2–6 weeks for a production slice with evals',
    engagement: 'Architecture first, then a grounded pipeline with measurable evals',
    stack: ['TypeScript', 'Python', 'PostgreSQL', 'pgvector', 'Eval harnesses', 'Observability'],
    deliverables: [
      'Source inventory and retrieval design',
      'Chunking, embedding, and citation flow',
      'Evaluation set for faithfulness and refusal',
      'Product UI with grounded answers',
      'Guardrails, logging, and fallback paths',
      'Cost and latency budget',
      'Handoff of prompts, evals, and repository',
    ],
  },
  {
    id: 'ops-consoles',
    slug: 'ops-consoles-custom-tools',
    title: 'Internal Ops Consoles & Custom Tools',
    kicker: 'Operator software',
    summary:
      'Purpose-built consoles for the work your team actually does: queues, reviews, inventory, approvals, and the data trail behind each action.',
    audience:
      'Operators stuck between spreadsheets and generic SaaS who need a tool that matches the real workflow and permission model.',
    timeline: '2–5 weeks for a focused console',
    engagement: 'Workflow mapping, then a production console with role-based access',
    stack: ['TypeScript', 'PostgreSQL', 'RLS', 'Role-based UI', 'Audit logs', 'Exports'],
    deliverables: [
      'Operator journey and permission matrix',
      'Queue, detail, and action surfaces',
      'Audit log for every state change',
      'Search, filters, and saved views',
      'CSV or API export where the team needs it',
      'Admin controls and recovery paths',
      'Training notes and repository handoff',
    ],
  },
  {
    id: 'mvp-sprints',
    slug: 'mvp-sprints',
    title: '14-Day Production MVP Sprints',
    kicker: 'First release',
    summary:
      'A tightly scoped first product that is production-hardened enough to put in front of real users, then handed over as a complete repository.',
    audience:
      'Founders who need a credible launch slice in two weeks: core workflow, auth, data, and a deployable app — not a clickable mock.',
    timeline: '14 days from locked scope to repository handoff',
    engagement: 'Fixed sprint with daily written progress and a day-14 walkthrough',
    stack: ['TypeScript', 'Astro or Next.js', 'PostgreSQL', 'Auth', 'CI/CD', 'GitHub'],
    deliverables: [
      'Day 1–2 scope lock and architecture',
      'Core product workflow',
      'Auth, data model, and essential integrations',
      'QA pass, error states, and empty states',
      'Production deploy path',
      'README, env map, and architecture notes',
      'Full repository ownership transfer',
    ],
  },
] as const;
