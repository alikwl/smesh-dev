import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import path from 'path';
import { execSync } from 'child_process';

try {
  process.loadEnvFile();
} catch (e) {}

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Error: SUPABASE_URL and SUPABASE_SERVICE_KEY must be defined in your env.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function run() {
  try {
    const slug = 'n8n-ai-powered-email-automation-rag';
    
    // 1. Copy the template JSON to a clean, URL-safe path
    const srcJsonPath = 'public/downloads/n8n AI-Powered Email Automation with RAG Template.json';
    const destJsonPath = 'public/downloads/n8n-ai-email-automation-rag-template.json';
    await fs.copyFile(srcJsonPath, destJsonPath);
    console.log(`✓ Copied template JSON to ${destJsonPath}`);

    // 2. Copy the generated mockup image to assets
    const srcImgPath = 'C:\\Users\\USER\\.gemini\\antigravity\\brain\\e843b5e0-2cfc-460c-8059-4bf65426de12\\n8n_ai_email_automation_rag_1783172199023.jpg';
    const destImgPath = 'public/assets/images/resources/n8n-ai-email-automation-rag.jpg';
    await fs.copyFile(srcImgPath, destImgPath);
    console.log(`✓ Copied preview mockup image to ${destImgPath}`);

    // 3. Read the markdown guide file
    const guidePath = 'public/downloads/n8n-ai-powered-email-automation-rag-complete-resource-guide-2026.md';
    const rawGuide = await fs.readFile(guidePath, 'utf8');

    // Parse locked_content: starting from the first line (# The Complete 2026 Guide...), but we will replace/format the title and metadata clean
    // The clean body will skip the Meta Title / Meta Description / Keyword block
    const lines = rawGuide.split('\n');
    
    // Let's extract the excerpt
    const excerpt = `Every business inbox is a goldmine — and a time sink. Inquiries about company info, support tickets, and routine questions flood in daily. Davide Boizza's n8n template solves this by combining IMAP monitoring, RAG document retrieval from Google Drive and Qdrant, and multi-pass AI review. This guide covers the full setup, credential authentications, error handling, and cost optimization of this system.`;

    // Let's filter out lines 3 to 17 (the meta suggestion metadata block)
    // Line 1 is the main H1 title.
    // Let's construct a clean, beautiful starting header block
    const cleanHeader = `**Author:** Haider Ali, Principal Automation Engineer & Founder, Smesh.dev  
**Last Updated:** July 2026  
**Reading Time:** ~25 minutes  
**Difficulty:** Intermediate to Advanced  

---
`;

    // Find where the first H2 starts (usually "## Why This Workflow Matters in 2026")
    const h2Index = lines.findIndex(line => line.trim().startsWith('## Why This Workflow Matters in 2026'));
    if (h2Index === -1) {
      throw new Error("Could not find start of guide content");
    }

    const cleanBody = lines.slice(h2Index).join('\n');
    const lockedContent = `${cleanHeader}\n${cleanBody}`;

    const resourceData = {
      slug,
      title: 'n8n AI-Powered Email Automation with RAG Blueprint',
      category: 'n8n Templates',
      target_service_tag: 'workflow-automation',
      description: 'A complete, production-ready n8n workflow for AI-powered email summarization, classification, RAG-powered responses (OpenAI/Qdrant), and auto-sending. Features detailed setup and credential guides.',
      meta_title: 'n8n AI Email Automation with RAG Guide | Smesh.dev',
      meta_description: 'Download the free n8n workflow template and step-by-step setup guide for email summarization, vector database search (Qdrant), and auto-responding.',
      format: 'email_gated',
      file_url: '/downloads/n8n-ai-email-automation-rag-template.json',
      bullet_points: [
        'Interactive 3-stage email processing (Summarize, Classify, Draft)',
        'Google Drive + Qdrant Vector Store configuration for grounded RAG context',
        'Double-pass LLM review loop for brand-voice and quality control',
        'Production-hardened error handling and logging patterns'
      ],
      thumbnail_url: '/assets/images/resources/n8n-ai-email-automation-rag.jpg',
      estimated_value: '$49 Value',
      teaser_points: [
        'Pre-configured IMAP trigger and SMTP outbound response flows',
        'Token-aware text splitting and vector embeddings ingestion script',
        'Production testing checklist and common edge case debug tips',
        'Detailed cost analysis and business ROI calculation guide'
      ],
      body_markdown: lockedContent,
      excerpt,
      published: true,
      cta_headline: 'Ready to deploy n8n email automation?',
      cta_subtext: 'Submit your email below to unlock the complete n8n JSON template and deployment guide.',
      faq_schema: [
        { 
          q: "Is this n8n email automation blueprint free to use?", 
          a: "Yes, the blueprint is completely free. Simply enter your email address to receive the JSON template file and complete setup guide." 
        },
        { 
          q: "Which vector database does this RAG workflow use?", 
          a: "This workflow is configured out-of-the-box to use Qdrant for storing and querying vector embeddings of your knowledge documents, but it can be easily swapped for Pinecone, pgvector, or Milvus." 
        },
        { 
          q: "Do I need a paid OpenAI API key to run this?", 
          a: "Yes, you will need an OpenAI API key (for gpt-4o / text-embedding-3-small) with active credits, or any other LLM provider supported by n8n (such as Anthropic Claude or local Ollama instances)." 
        },
        { 
          q: "How does the email auto-drafting review loop work?", 
          a: "The system uses a double-pass LLM review loop. The first pass generates a response drafted from retrieval-grounded context. The second pass acts as a brand-voice auditor to review, sanitize, and format the draft before sending it." 
        }
      ]
    };

    console.log("Upserting resource into Supabase database...");
    
    // Check if the resource already exists
    const { data: existing, error: fetchError } = await supabase
      .from('resources')
      .select('id')
      .eq('slug', slug)
      .maybeSingle();

    if (fetchError) throw fetchError;

    let dbError;
    if (existing) {
      console.log(`Resource already exists with ID: ${existing.id}. Updating...`);
      const { error } = await supabase
        .from('resources')
        .update({
          ...resourceData,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id);
      dbError = error;
    } else {
      console.log("Creating new resource...");
      const { error } = await supabase
        .from('resources')
        .insert([resourceData]);
      dbError = error;
    }

    if (dbError) throw dbError;
    console.log("✓ Successfully upserted resource in database!");

    // 4. Run scripts/fetch-resources.js
    console.log("Compiling local resource markdown files...");
    execSync('node scripts/fetch-resources.js', { stdio: 'inherit' });
    console.log("✓ Successfully compiled local resource files!");

  } catch (err) {
    console.error("Error during resource insertion:", err);
    process.exit(1);
  }
}

run();
