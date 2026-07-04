import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import { execSync } from 'child_process';

try {
  process.loadEnvFile();
} catch (e) {}

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in environment variables.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function run() {
  try {
    const filePath = './src/content/posts/2026-07-04-n8n-ai-powered-email-automation-rag.md';
    const fileContent = await fs.readFile(filePath, 'utf-8');

    // Parse Frontmatter and Body
    const match = fileContent.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) {
      throw new Error("Could not parse MDX frontmatter");
    }

    const frontmatterBlock = match[1];
    const bodyContent = match[2].trim();

    // Basic YAML parser
    const frontmatter = {};
    frontmatterBlock.split('\n').forEach(line => {
      const parts = line.split(':');
      if (parts.length >= 2) {
        const key = parts[0].trim();
        let val = parts.slice(1).join(':').trim();
        // strip quotes
        if (val.startsWith('"') && val.endsWith('"')) {
          val = val.substring(1, val.length - 1);
        }
        if (val.startsWith('-')) {
          // ignore array item parsing if it is listed below, we'll parse tags manually
          return;
        }
        frontmatter[key] = val;
      }
    });

    const slug = 'n8n-ai-powered-email-automation-rag';
    const title = frontmatter.title || 'Building a Production-Grade AI Email Agent with n8n and RAG';
    const category = frontmatter.category || 'Workflow Automation';
    const tags = ['n8n', 'AI Agents', 'RAG', 'Email Automation', 'Supabase', 'Qdrant'];
    const excerpt = frontmatter.description || '';
    const seoTitle = 'Build an n8n AI Email Automation Agent with RAG | Smesh';
    const seoDescription = excerpt.substring(0, 155);

    const blogPostData = {
      slug,
      title,
      excerpt,
      content: bodyContent,
      category,
      tags,
      published: true,
      published_at: new Date().toISOString(),
      seo_title: seoTitle,
      seo_description: seoDescription,
      word_count: bodyContent.split(/\s+/).length,
      faq_schema: [
        {
          q: "Can I replace Qdrant with Supabase pgvector?",
          a: "Yes. Deploying the pgvector extension on Supabase is highly recommended for production systems as it consolidates your relational data and vector embeddings into a single database."
        },
        {
          q: "Is self-hosting n8n required for this email workflow?",
          a: "While not strictly required, self-hosting n8n is highly recommended for security, data privacy, and flat-rate pricing to prevent per-execution cost surprises."
        },
        {
          q: "How does the system prevent auto-reply loops?",
          a: "We implement rigorous loop checks immediately after the trigger, validating message headers (Auto-Reply, Out of Office) and checking if the sender email matches our outbound address to block execution."
        },
        {
          q: "What LLMs work best for email drafting and auditing?",
          a: "For classification and auditing, fast models like OpenAI GPT-4o-mini or Claude Haiku are highly cost-efficient. For final email response generation, we recommend powerful models like GPT-4o or Claude 3.5 Sonnet to preserve natural tone."
        }
      ],
      last_modified: new Date().toISOString()
    };

    console.log("Upserting blog post to Supabase blog_posts table...");
    const { error: dbError } = await supabase
      .from('blog_posts')
      .upsert(blogPostData, { onConflict: 'slug' });

    if (dbError) throw dbError;
    console.log("✓ Successfully upserted blog post into Supabase!");

    // run embedding generation
    console.log("Indexing new content for RAG query search...");
    try {
      execSync('node scripts/embed-knowledge.js', { stdio: 'inherit' });
      console.log("✓ Successfully updated vector embeddings!");
    } catch (e) {
      console.warn("[Warning] Failed to run embed-knowledge.js. You may need to run it manually later.", e.message);
    }

  } catch (err) {
    console.error("Error during blog creation:", err);
    process.exit(1);
  }
}

run();
