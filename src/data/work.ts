export const showcases = [
  {
    id: 'saas-ops',
    title: 'Multi-Tenant SaaS & Ops Console',
    label: 'Representative build',
    summary:
      'A customer workspace plus an operator console sharing one Postgres model, tenant isolation, and typed contracts from UI to database.',
    video: '/media/studio-reel.mp4',
    poster: '/media/studio-reel-poster.webp',
    image: '/images/arch-saas.webp',
    specs: [
      { label: 'Tenancy', value: 'Org → workspace → role' },
      { label: 'Data access', value: 'Postgres RLS' },
      { label: 'Contracts', value: 'End-to-end TypeScript' },
      { label: 'Handoff', value: 'Full GitHub repo' },
    ],
    tabs: [
      {
        id: 'surface',
        label: 'Product surface',
        body: 'Authenticated app shell, role-aware navigation, empty states, and operator queues designed around the real job — not a generic dashboard kit.',
      },
      {
        id: 'data',
        label: 'Data model',
        body: 'Organizations, memberships, and records keyed by tenant. Policies enforce isolation in the database so a missed UI check cannot leak rows.',
      },
      {
        id: 'ops',
        label: 'Ops console',
        body: 'Internal review queues, audit history, and admin recovery paths sit beside the customer product without a second, disconnected tool.',
      },
    ],
  },
  {
    id: 'rag-product',
    title: 'Grounded AI Product & RAG Pipeline',
    label: 'Representative build',
    summary:
      'An AI product that answers from approved sources, cites evidence, and refuses when retrieval cannot support the claim.',
    video: '/media/ai-pipeline.mp4',
    poster: '/media/ai-pipeline-poster.webp',
    image: '/images/mascot-console.webp',
    specs: [
      { label: 'Retrieval', value: 'Chunk + vector search' },
      { label: 'Eval', value: 'Faithfulness gate' },
      { label: 'UX', value: 'Citations in the answer' },
      { label: 'Failure', value: 'Refuse, then escalate' },
    ],
    tabs: [
      {
        id: 'ingest',
        label: 'Ingest',
        body: 'Documents are versioned, chunked, and mapped to source IDs so every answer can point back to the paragraph that supported it.',
      },
      {
        id: 'eval',
        label: 'Evaluation',
        body: 'A fixed eval set checks faithfulness, citation coverage, and refusal behavior before a prompt or retriever change ships.',
      },
      {
        id: 'serve',
        label: 'Product',
        body: 'The interface shows the answer, the sources, and a clear unsupported state. Latency and cost stay inside a budget agreed at architecture.',
      },
    ],
  },
  {
    id: 'rls-architecture',
    title: 'High-Performance PostgreSQL / RLS Architecture',
    label: 'Architecture demo',
    summary:
      'Tenant isolation designed in SQL: InitPlan-friendly policies, indexed tenant keys, and query paths that stay predictable as rows grow.',
    video: '/media/sprint-progress.mp4',
    poster: '/media/sprint-progress-poster.webp',
    image: '/images/mascot-hero.webp',
    specs: [
      { label: 'Policies', value: 'InitPlan-optimized RLS' },
      { label: 'Indexes', value: 'Tenant-leading keys' },
      { label: 'Audit', value: 'Append-only trail' },
      { label: 'Review', value: 'Least privilege' },
    ],
    tabs: [
      {
        id: 'policy',
        label: 'Policies',
        body: 'RLS predicates read tenant context once per statement. Policies stay sargable so the planner can use tenant-leading indexes.',
      },
      {
        id: 'query',
        label: 'Query path',
        body: 'Hot reads are explained, indexed, and measured. The goal is stable p95 latency, not a demo query on an empty table.',
      },
      {
        id: 'audit',
        label: 'Audit',
        body: 'Sensitive writes append an immutable trail: actor, tenant, action, and timestamp. Operators can reconstruct what changed.',
      },
    ],
  },
  {
    id: 'mvp-launch',
    title: '14-Day Launch MVP',
    label: 'Representative build',
    summary:
      'A first release with auth, the core workflow, production error states, and a repository the founder owns on day 14.',
    video: '/media/sprint-progress.mp4',
    poster: '/media/sprint-progress-poster.webp',
    image: '/images/mascot-stand.webp',
    specs: [
      { label: 'Scope', value: 'One core workflow' },
      { label: 'Auth', value: 'Production sessions' },
      { label: 'QA', value: 'Empty, error, loading' },
      { label: 'Day 14', value: 'Repo + walkthrough' },
    ],
    tabs: [
      {
        id: 'scope',
        label: 'Scope',
        body: 'Days 1–2 lock the user, the job, and the architecture. Anything that does not serve the first release waits.',
      },
      {
        id: 'build',
        label: 'Build',
        body: 'Days 3–11 produce working software: core flow, data, integrations, and the AI or ops layer if the sprint requires it.',
      },
      {
        id: 'handoff',
        label: 'Handoff',
        body: 'Days 12–14 harden, QA, and transfer the repository, environment map, and a recorded walkthrough of how to ship the next change.',
      },
    ],
  },
] as const;
