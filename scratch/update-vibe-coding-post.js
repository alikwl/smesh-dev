import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

try {
  process.loadEnvFile();
} catch (e) {}

const supabaseUrl = process.env.SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const targetId = 'c2553219-8a66-4964-b25e-a42a3c5a7be3';

const seoTitle = 'Building Smesh.dev with AI: The Vibe Coding Revolution';
const metaTitle = 'Building Smesh.dev with AI: The Vibe Coding Revolution';
const seoDescription = 'Learn how we built Smesh.dev in 3 days using high-context AI agents, Astro 5, and Supabase. Explore n8n workflow blueprints and vibe coding guides.';
const metaDescription = 'Learn how we built Smesh.dev in 3 days using high-context AI agents, Astro 5, and Supabase. Explore n8n workflow blueprints and vibe coding guides.';
const excerpt = 'A deep dive into Vibe Coding: the paradigm shift from writing syntax line-by-line to directing high-context AI agents. Learn how I built Smesh.dev in less than 3 days using Astro 5, Supabase PostgreSQL, and automated n8n routing pipelines.';

const faqSchema = [
  {
    "question": "What is Vibe Coding?",
    "answer": "Vibe Coding is a software development paradigm where engineers operate as high-level systems architects, using high-context AI agents to execute code generation, refactoring, and terminal commands autonomously, rather than manually writing syntax line-by-line."
  },
  {
    "question": "What are the 4 pillars of Vibe Coding?",
    "answer": "The 4 pillars are: Intent Specification (precise Markdown requirements), Agentic Co-Execution (tool-equipped terminal agents), Continuous Verification Loop (linting, type-checking, and tests), and Modular Architecture (small, cohesive components)."
  },
  {
    "question": "What tech stack was used for Smesh.dev?",
    "answer": "Smesh.dev is built using Astro 5 for static HTML generation, Supabase for relational PostgreSQL datastores, n8n for lead management workflows, Tailwind CSS for styling, and GitHub Pages for zero-cost static hosting."
  },
  {
    "question": "How does Vibe Coding benefit clients?",
    "answer": "Clients receive production-ready integrations and websites in weeks instead of months. The stack uses open-source tools (n8n + Supabase), which eliminates high recurring Zapier and infrastructure fees."
  }
];

async function update() {
  const contentPath = 'C:\\Users\\USER\\.gemini\\antigravity\\brain\\e843b5e0-2cfc-460c-8059-4bf65426de12\\scratch\\vibe_coding_post.md';
  console.log("Reading content from absolute path...");
  const content = fs.readFileSync(contentPath, 'utf8');
  const words = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(words / 220);
  
  console.log(`Updating article in Supabase... (Word count: ${words}, Read time: ${readingTime})`);
  const { data, error } = await supabase
    .from('blog_posts')
    .update({
      seo_title: seoTitle,
      meta_title: metaTitle,
      seo_description: seoDescription,
      meta_description: metaDescription,
      excerpt: excerpt,
      content: content,
      faq_schema: faqSchema,
      word_count: words,
      reading_time: readingTime,
      last_modified: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })
    .eq('id', targetId);
    
  if (error) {
    console.error("Error updating Supabase:", error);
  } else {
    console.log("Supabase blog post successfully updated!");
  }
}
update();
