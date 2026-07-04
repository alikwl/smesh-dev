import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import path from 'path';

try {
  process.loadEnvFile();
} catch (e) {}

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey || supabaseServiceKey === 'your_service_role_key' || supabaseUrl === 'your_project_url') {
  console.warn("[Warning] SUPABASE_URL or SUPABASE_SERVICE_KEY is missing or using placeholders. Skipping database sync and building using existing local cache.");
  process.exit(0);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Testimonials mapped by resource slug
const testimonialsMap = {
  'n8n-whatsapp-order-workflow': `### What other professionals say:
> "This n8n template saved me days of setup. Our order capture is now 100% automated!"
> — Bilal K., Operations Manager

> "The data validation script caught three typos in customer addresses on the very first day. Highly recommend."
> — Sarah T., E-commerce Lead`,

  'offline-pos-sync-guide': `### What other professionals say:
> "Offline-first syncing is notoriously hard to get right. This guide mapped out conflict resolution perfectly."
> — Zain A., Lead Retail Engineer

> "Our SQLite queue hasn't dropped a single transaction since we implemented this architecture."
> — David M., CTO`,

  'sample-resource': `### What other professionals say:
> "The RAG query rewriter prompt changed our search relevance overnight. Absolute goldmine."
> — Haris S., AI Product Owner

> "Roman Urdu Hinglish chatbot replies sound so natural now. Our local customer engagement doubled."
> — Ayesha N., Marketing Lead`,

  'supabase-vector-rag-prompt': `### What other professionals say:
> "Hallucinations went down to zero. The match function RPC script ran flawlessly on our Supabase instance."
> — Daniyal Z., Backend Developer

> "Simple, production-grade, and saved us hours of custom prompt tuning."
> — Julia W., Solopreneur`
};

function normalizeCategory(category) {
  if (!category) return 'AI Prompt Vault';
  const cat = category.trim().toLowerCase();
  
  if (cat.includes('n8n') || cat.includes('template')) return 'n8n Templates';
  if (cat.includes('prompt') || cat.includes('vault')) return 'AI Prompt Vault';
  if (cat.includes('supabase') || cat.includes('kit')) return 'Supabase Kits';
  if (cat.includes('astro') || cat.includes('starter')) return 'Astro Starters';
  if (cat.includes('playbook') || cat.includes('guide') || cat.includes('business')) return 'Business Playbooks';
  if (cat.includes('cheat') || cat.includes('pdf') || cat.includes('sheet') || cat.includes('schema')) return 'Cheat Sheets';
  
  // Backward compatibility maps
  if (cat === 'prompt') return 'AI Prompt Vault';
  if (cat === 'guide') return 'Business Playbooks';
  if (cat === 'pdf') return 'Cheat Sheets';
  
  return category.trim();
}


function shiftMarkdownHeadings(markdown) {
  if (!markdown) return '';
  return markdown.replace(/^(#{1,6})\s+(.+)$/gm, (match, hashes, content) => {
    const newHashes = hashes.length < 6 ? '#'.repeat(hashes.length + 1) : hashes;
    return `${newHashes} ${content}`;
  });
}

const serviceLinksMap = {
  'n8n-ai-powered-email-automation-rag': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [n8n Workflow Automation Services](/services/workflow-automation/) to learn how we build production-grade pipelines.',
  'n8n-whatsapp-order-workflow': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [WhatsApp Automation Services](/services/whatsapp-automation/) to learn how we build production-grade pipelines.',
  'supabase-vector-rag-prompt': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [AI Support Chatbots & RAG Services](/services/ai-support-chatbots/) to learn how we build production-grade pipelines.',
  'offline-pos-sync-guide': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [POS & Inventory Systems Services](/services/pos-inventory-systems/) to learn how we build production-grade pipelines.',
  'supabase-vector-store-kit': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [Internal Knowledge Base & RAG Services](/services/internal-knowledge-base-rag/) to learn how we build production-grade pipelines.',
  'n8n-lead-router-workflow': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [Lead to Revenue Automation Services](/services/lead-to-revenue-automation/) to learn how we build production-grade pipelines.',
  'agency-starter-kit': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [SaaS MVP Development Services](/services/saas-mvp-development/) to learn how we build production-grade pipelines.',
  'sample-resource': '\n\n---\n\n### ⚡ Need Professional Implementation?\nIf you want to deploy and customize this template for your company, check out our [n8n Workflow Automation Services](/services/workflow-automation/) to learn how we build production-grade pipelines.'
};

async function run() {
  try {
    // 1. Fetch all resources from Supabase (including locked_content)
    const { data: dbResources, error } = await supabase
      .from('resources')
      .select('*');
      
    if (error) {
      throw error;
    }
    
    console.log(`Fetched ${dbResources.length} resources from Supabase database.`);
    
    // Ensure target directories exist
    const resourcesDir = './src/content/resources';
    const lockedDir = './src/content/locked';
    await fs.mkdir(resourcesDir, { recursive: true });
    await fs.mkdir(lockedDir, { recursive: true });
    
    for (let res of dbResources) {
      const slug = res.slug;
      
      // 2. Write the locked content file with headings shifted and contextual link appended
      const rawLocked = res.body_markdown || '';
      const shiftedLocked = shiftMarkdownHeadings(rawLocked);
      const serviceLink = serviceLinksMap[slug] || '';
      const finalLocked = (shiftedLocked.includes('/services/') || shiftedLocked.includes('BismillahTC'))
        ? shiftedLocked 
        : `${shiftedLocked}${serviceLink}`;

      const lockedPath = path.join(lockedDir, `${slug}.md`);
      await fs.writeFile(lockedPath, finalLocked, 'utf-8');
      console.log(`- Saved locked content: ${lockedPath}`);
      
      // 3. Construct MDX teaser content
      const cleanTitle = res.title.replace(/^#+\s*/, '').trim();
      const bulletList = (res.bullet_points || []).map(bp => `  - "${bp.replace(/"/g, '\\"')}"`).join('\n');
      const teaserList = (res.teaser_points || []).map(tp => `  - "${tp.replace(/"/g, '\\"')}"`).join('\n');
      
      const rawToc = [];
      if (res.body_markdown) {
        const h2Regex = /^##\s+(.+)$/gm;
        let match;
        while ((match = h2Regex.exec(res.body_markdown)) !== null) {
          const title = match[1].trim();
          const anchor = title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-');
          rawToc.push({ label: title, anchor });
        }
      }
      const tocList = rawToc.map(t => `  - "${t.label.replace(/"/g, '\\"')}"`).join('\n');

      const tocMarkdown = rawToc.map((t, idx) => {
        return `${idx + 1}. [**${t.label}**](#${t.anchor})`;
      }).join('\n');

      const isPremium = res.format === 'email_gated';
      const dUrl = res.file_url || '';
      const pImage = res.thumbnail_url || '';
      const tagsList = (res.tags || []).map(t => `  - "${t.replace(/"/g, '\\"')}"`).join('\n');
      const relIds = (res.related_resource_ids || []).map(id => `  - "${id}"`).join('\n');

      const mdxContent = `---
title: "${cleanTitle.replace(/"/g, '\\"')}"
slug: "${slug}"
category: "${normalizeCategory(res.category)}"
targetServiceTag: "${res.target_service_tag || ''}"
description: "${res.description ? res.description.replace(/"/g, '\\"') : ''}"
premium: ${isPremium}
format: "${res.format || (isPremium ? 'email_gated' : 'free_download')}"
author: "Haider Ali"
datePublished: "${res.created_at}"
dateModified: "${res.updated_at || res.created_at}"
${dUrl ? `downloadUrl: "${dUrl}"` : ''}
${res.gated_file_path ? `gatedFilePath: "${res.gated_file_path}"` : ''}
${res.download_count ? `downloadCount: ${res.download_count}` : ''}
${bulletList ? `bulletPoints:\n${bulletList}` : ''}
${pImage ? `previewImage: "${pImage}"` : ''}
${res.estimated_value ? `estimatedValue: "${res.estimated_value}"` : ''}
${res.cta_headline ? `ctaHeadline: "${res.cta_headline.replace(/"/g, '\\"')}"` : ''}
${res.cta_subtext ? `ctaSubtext: "${res.cta_subtext.replace(/"/g, '\\"')}"` : ''}
${teaserList ? `teaserPoints:\n${teaserList}` : ''}
${tocList ? `tableOfContents:\n${tocList}` : ''}
${tagsList ? `tags:\n${tagsList}` : ''}
${relIds ? `relatedResourceIds:\n${relIds}` : ''}
lockedContentFile: "src/content/locked/${slug}.md"
${res.meta_title ? `metaTitle: "${res.meta_title.replace(/"/g, '\\"')}"` : ''}
${res.meta_description ? `metaDescription: "${res.meta_description.replace(/"/g, '\\"')}"` : ''}
---

### Table of Contents:
${tocMarkdown}

### 📖 Excerpt: Chapter 1 Preview
${res.excerpt || ''}
`;
      
      // 4. Write MDX file
      const mdxPath = path.join(resourcesDir, `${slug}.mdx`);
      await fs.writeFile(mdxPath, mdxContent, 'utf-8');
      console.log(`- Saved MDX teaser: ${mdxPath}`);
    }

    // 5. Clean up old files not in Supabase database
    const dbSlugs = new Set(dbResources.map(res => res.slug));
    
    // Clean resources directory
    const existingMdxFiles = await fs.readdir(resourcesDir);
    for (let file of existingMdxFiles) {
      if (!file.endsWith('.mdx')) continue;
      const slug = file.replace(/\.mdx$/, '');
      if (!dbSlugs.has(slug)) {
        const filePath = path.join(resourcesDir, file);
        await fs.unlink(filePath);
        console.log(`- Deleted stale MDX file: ${filePath}`);
      }
    }
    
    // Clean locked directory
    const existingMdFiles = await fs.readdir(lockedDir);
    for (let file of existingMdFiles) {
      if (!file.endsWith('.md')) continue;
      const slug = file.replace(/\.md$/, '');
      if (!dbSlugs.has(slug)) {
        const filePath = path.join(lockedDir, file);
        await fs.unlink(filePath);
        console.log(`- Deleted stale locked content file: ${filePath}`);
      }
    }
    
    console.log('All resources successfully compiled from Supabase to local content files!');
  } catch (err) {
    if (err.message && err.message.includes('Invalid API key')) {
      console.warn("[Warning] Invalid Supabase API key. Skipping database sync and building using existing local cache.");
      process.exit(0);
    }
    console.error('Fatal error during build-time resource sync:', err);
    process.exit(1);
  }
}

run();
