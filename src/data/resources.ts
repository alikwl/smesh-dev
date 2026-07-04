export interface Resource {
  slug: string;
  title: string;
  category: string;
  description: string;
  format: 'free_download' | 'email_gated';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  updated: string;
  setupTime: string;
  isFeatured: boolean;
  downloads: number;
  previewImage: string;
  targetServiceTag: string;
}

export const RESOURCES_DATA: Resource[] = [
  {
    slug: 'n8n-ai-powered-email-automation-rag',
    title: 'n8n AI-Powered Email Automation with RAG Blueprint',
    category: 'n8n Templates',
    description: 'Automate client email replies using n8n IMAP monitoring, GPT-4o-mini intent classification, and semantic vector database retrieval.',
    format: 'email_gated',
    difficulty: 'Advanced',
    updated: 'Jul 2026',
    setupTime: '25 mins',
    isFeatured: true,
    downloads: 920,
    previewImage: '/assets/images/resources/n8n-ai-email-automation-rag.jpg',
    targetServiceTag: 'ai-support-chatbots'
  },
  {
    slug: 'n8n-lead-router-workflow',
    title: 'Automated Inbound Lead Routing Workflow',
    category: 'n8n Templates',
    description: 'Instantly route inbound client requests from web forms to Slack/WhatsApp alerts and CRM ledgers using dynamic routing logic.',
    format: 'email_gated',
    difficulty: 'Intermediate',
    updated: 'Jun 2026',
    setupTime: '15 mins',
    isFeatured: true,
    downloads: 650,
    previewImage: '/assets/images/resources/n8n-whatsapp-order-workflow.png',
    targetServiceTag: 'lead-to-revenue-automation'
  },
  {
    slug: 'supabase-vector-store-kit',
    title: 'Supabase Vector Store & RAG Starter Kit',
    category: 'Supabase Kits',
    description: 'Quickly bootstrap semantic search capabilities on PostgreSQL using Supabase edge functions, pgvector embeddings, and Drizzle schemas.',
    format: 'email_gated',
    difficulty: 'Advanced',
    updated: 'Jul 2026',
    setupTime: '30 mins',
    isFeatured: true,
    downloads: 890,
    previewImage: '/assets/images/resources/supabase-rag-prompt.webp',
    targetServiceTag: 'internal-knowledge-base-rag'
  },
  {
    slug: 'agency-starter-kit',
    title: 'High-Performance Astro Agency Boilerplate',
    category: 'Astro Starters',
    description: 'A responsive, SEO-ready Astro starter kit configured with local caching, Tailwind CSS, and optimized page speed structure.',
    format: 'free_download',
    difficulty: 'Intermediate',
    updated: 'May 2026',
    setupTime: '10 mins',
    isFeatured: false,
    downloads: 480,
    previewImage: '/assets/images/placeholder.png',
    targetServiceTag: 'business-websites'
  },
  {
    slug: 'n8n-whatsapp-order-workflow',
    title: 'n8n WhatsApp Auto-Order Intake Schema',
    category: 'PDF',
    description: 'Listen for WhatsApp customer ordering intents, parse items automatically, and write details straight to Google Sheets / Airtable.',
    format: 'email_gated',
    difficulty: 'Intermediate',
    updated: 'Apr 2026',
    setupTime: '20 mins',
    isFeatured: false,
    downloads: 580,
    previewImage: '/assets/images/resources/n8n-whatsapp-order-workflow.png',
    targetServiceTag: 'whatsapp-automation'
  },
  {
    slug: 'offline-pos-sync-guide',
    title: 'Offline-First Local POS Sync Guide',
    category: 'Guide',
    description: 'How to design resilient inventory synchronization for brick-and-mortar stores with patchy internet connectivity.',
    format: 'free_download',
    difficulty: 'Advanced',
    updated: 'Mar 2026',
    setupTime: '45 mins',
    isFeatured: false,
    downloads: 350,
    previewImage: '/assets/images/placeholder.png',
    targetServiceTag: 'pos-inventory-systems'
  },
  {
    slug: 'sample-resource',
    title: '10 Premium AI System Prompts Packs',
    category: 'Prompt',
    description: 'A curated collection of production-tested system prompts for support chatbots, automated copy generation, and data extraction.',
    format: 'free_download',
    difficulty: 'Beginner',
    updated: 'Feb 2026',
    setupTime: '5 mins',
    isFeatured: false,
    downloads: 780,
    previewImage: '/assets/images/resources/10-premium-prompts.webp',
    targetServiceTag: 'multi-agent-ai-systems'
  },
  {
    slug: 'supabase-vector-rag-prompt',
    title: 'Production-Grade Supabase RAG Prompt',
    category: 'Prompt',
    description: 'Optimize LLM outputs by feeding them precise context vectors retrieved from Supabase pgvector columns using modern prompt designs.',
    format: 'free_download',
    difficulty: 'Intermediate',
    updated: 'Jan 2026',
    setupTime: '10 mins',
    isFeatured: false,
    downloads: 520,
    previewImage: '/assets/images/resources/supabase-rag-prompt.webp',
    targetServiceTag: 'internal-knowledge-base-rag'
  }
];
