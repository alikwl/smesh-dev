import { createClient } from '@supabase/supabase-js';
import { GoogleGenAI } from '@google/genai';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

// Load environment variables from .env
try {
  process.loadEnvFile();
} catch (e) {
  console.log("process.loadEnvFile() not supported or failed, relying on shell env.");
}

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;
const geminiApiKey = process.env.GEMINI_API_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Error: SUPABASE_URL and SUPABASE_SERVICE_KEY must be defined in your env.");
  process.exit(1);
}

if (!geminiApiKey) {
  console.error("\n========================================================");
  console.error("CRITICAL ERROR: GEMINI_API_KEY is not defined in your env.");
  console.error("Please add GEMINI_API_KEY to your .env file or export it:");
  console.error('printf "Enter GEMINI_API_KEY: " && read -s val && echo "GEMINI_API_KEY=$val" >> .env');
  console.error("========================================================\n");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);
const ai = new GoogleGenAI({ apiKey: geminiApiKey });

// Clean markup to extract clean indexable prose text
function cleanContent(text) {
  if (!text) return "";
  
  // Remove Frontmatter
  let clean = text.replace(/^---[\s\S]*?---/, '');
  // Remove Markdown links [text](url) -> text
  clean = clean.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Remove Script tags
  clean = clean.replace(/<script[\s\S]*?<\/script>/gi, '');
  // Remove Style tags
  clean = clean.replace(/<style[\s\S]*?<\/style>/gi, '');
  // Remove HTML comments
  clean = clean.replace(/<!--[\s\S]*?-->/g, '');
  // Remove JSX/JS comments
  clean = clean.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
  // Remove HTML tags
  clean = clean.replace(/<[^>]*>/g, ' ');
  // Decode common HTML entities
  clean = clean.replace(/&nbsp;/gi, ' ')
               .replace(/&amp;/gi, '&')
               .replace(/&lt;/gi, '<')
               .replace(/&gt;/gi, '>');
  // Normalize double whitespaces
  clean = clean.replace(/\s+/g, ' ').trim();
  return clean;
}

// Split text into chunks with sliding sentence-level overlap
function splitIntoChunks(text, maxChars = 1500, overlap = 225) {
  // Split by sentence boundaries to preserve readability
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text];
  const chunks = [];
  let currentChunk = "";

  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > maxChars) {
      if (currentChunk.trim()) {
        chunks.push(currentChunk.trim());
      }
      
      // Calculate overlap by getting the tail end of words in the current chunk
      const words = currentChunk.split(' ');
      let overlapText = "";
      for (let i = words.length - 1; i >= 0; i--) {
        if ((words[i] + " " + overlapText).length < overlap) {
          overlapText = words[i] + " " + overlapText;
        } else {
          break;
        }
      }
      currentChunk = overlapText + sentence;
    } else {
      currentChunk += sentence;
    }
  }
  
  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }
  
  return chunks;
}

async function indexFile(filePath, relativeUrl, pageTitle, section) {
  try {
    const rawContent = await fs.readFile(filePath, 'utf8');
    const cleanText = cleanContent(rawContent);
    if (!cleanText || cleanText.length < 50) return; // Skip thin content

    const chunks = splitIntoChunks(cleanText, 1500, 225);
    console.log(`Processing file: ${filePath} (${chunks.length} chunks)`);

    for (let i = 0; i < chunks.length; i++) {
      const chunkText = chunks[i];
      const contentHash = crypto.createHash('sha256').update(chunkText).digest('hex');

      // Pre-flight check: see if this chunk already exists to prevent duplicate API hits
      const { data: existing } = await supabase
        .from('knowledge_base')
        .select('id')
        .eq('metadata->>url', relativeUrl)
        .eq('metadata->>content_hash', contentHash)
        .maybeSingle();

      if (existing) {
        console.log(`  - Chunk ${i + 1}/${chunks.length} already indexed. Skipping.`);
        continue;
      }

      console.log(`  - Generating embedding for chunk ${i + 1}/${chunks.length}...`);
      
      // Generate embedding vector using gemini-embedding-2 (768 dimensions output)
      const embeddingRes = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: chunkText,
        config: {
          outputDimensionality: 768
        }
      });

      const embeddingVector = embeddingRes.embeddings[0].values;

      const metadata = {
        url: relativeUrl,
        title: pageTitle,
        content_hash: contentHash,
        section: section || 'Static Page',
        chunk_index: i
      };

      const { error } = await supabase
        .from('knowledge_base')
        .insert({
          content: chunkText,
          embedding: embeddingVector,
          metadata
        });

      if (error) {
        console.error(`Error inserting chunk ${i}:`, error.message);
      }
    }
  } catch (error) {
    console.error(`Failed to index file ${filePath}:`, error.message);
  }
}

async function run() {
  console.log("=========================================");
  console.log("Smesh.Dev Knowledge Embedding Generator");
  console.log("=========================================");

  // 1. Index Local Astro Content Collections
  const collections = [
    { dir: 'src/content/services', urlPrefix: '/services/', title: 'Service Details', section: 'Services' },
    { dir: 'src/content/portfolio', urlPrefix: '/portfolio/', title: 'Portfolio Project', section: 'Portfolio' },
    { dir: 'src/content/resources', urlPrefix: '/resources/', title: 'Resource Hub', section: 'Resources' },
    { dir: 'src/content/demos', urlPrefix: '/demos/', title: 'Interactive Demo', section: 'Demos' }
  ];

  for (const coll of collections) {
    try {
      const files = await fs.readdir(coll.dir);
      for (const file of files) {
        if (file.endsWith('.md') || file.endsWith('.mdx')) {
          const slug = file.replace(/\.(md|mdx)$/, '');
          const filePath = path.join(coll.dir, file);
          const relativeUrl = `${coll.urlPrefix}${slug}/`;
          
          // Make a descriptive title from slug
          const pageTitle = slug
            .split('-')
            .map(w => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');

          await indexFile(filePath, relativeUrl, `${pageTitle} | Smesh.dev`, coll.section);
        }
      }
    } catch (e) {
      console.log(`Skipping directory ${coll.dir} (not found or inaccessible).`);
    }
  }

  // 2. Index Static Pages
  const staticPages = [
    { file: 'src/pages/index.astro', url: '/', title: 'Home | Smesh.dev - Personal Automation Studio', section: 'Homepage' },
    { file: 'src/pages/about.astro', url: '/about/', title: 'About Haider Ali & Smesh.dev', section: 'About Us' },
    { file: 'src/pages/contact.astro', url: '/contact/', title: 'Contact & Free Automation Audit', section: 'Contact' },
    { file: 'src/pages/pricing.astro', url: '/pricing/', title: 'Pricing & Operational Packages', section: 'Pricing' },
    { file: 'src/pages/faq.astro', url: '/faq/', title: 'Frequently Asked Questions', section: 'FAQ' },
    { file: 'src/pages/privacy.astro', url: '/privacy/', title: 'Privacy Policy', section: 'Legal' },
    { file: 'src/pages/terms.astro', url: '/terms/', title: 'Terms of Service', section: 'Legal' }
  ];

  for (const page of staticPages) {
    await indexFile(page.file, page.url, page.title, page.section);
  }

  // 3. Index Dynamic Blog Posts from Supabase
  console.log("\nFetching dynamic blog posts from Supabase database...");
  try {
    const { data: posts, error } = await supabase
      .from('blog_posts')
      .select('slug, title, content, category')
      .eq('published', true);

    if (error) throw error;

    console.log(`Found ${posts ? posts.length : 0} published blog posts.`);

    if (posts) {
      for (const post of posts) {
        const cleanText = cleanContent(post.content);
        if (!cleanText || cleanText.length < 50) continue;

        const chunks = splitIntoChunks(cleanText, 1500, 225);
        const relativeUrl = `/blog/${post.slug}/`;
        console.log(`Processing blog post: ${post.slug} (${chunks.length} chunks)`);

        for (let i = 0; i < chunks.length; i++) {
          const chunkText = chunks[i];
          const contentHash = crypto.createHash('sha256').update(chunkText).digest('hex');

          // Check if exists
          const { data: existing } = await supabase
            .from('knowledge_base')
            .select('id')
            .eq('metadata->>url', relativeUrl)
            .eq('metadata->>content_hash', contentHash)
            .maybeSingle();

          if (existing) {
            console.log(`  - Chunk ${i + 1}/${chunks.length} already indexed. Skipping.`);
            continue;
          }

          console.log(`  - Generating embedding for blog chunk ${i + 1}/${chunks.length}...`);
          
          const embeddingRes = await ai.models.embedContent({
            model: 'gemini-embedding-2',
            contents: chunkText,
            config: {
              outputDimensionality: 768
            }
          });

          const embeddingVector = embeddingRes.embeddings[0].values;

          const metadata = {
            url: relativeUrl,
            title: `${post.title} | Blog Smesh.dev`,
            content_hash: contentHash,
            section: 'Blog',
            chunk_index: i
          };

          const { error: insErr } = await supabase
            .from('knowledge_base')
            .insert({
              content: chunkText,
              embedding: embeddingVector,
              metadata
            });

          if (insErr) {
            console.error(`Error inserting blog chunk ${i}:`, insErr.message);
          }
        }
      }
    }
  } catch (error) {
    console.error("Failed to index dynamic blog posts:", error.message);
  }

  console.log("\n=========================================");
  console.log("Knowledge Base Indexing Completed!");
  console.log("=========================================");
}

run();
