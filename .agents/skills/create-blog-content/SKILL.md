---
name: create-blog-content
description: High-intelligence blog post writer for Smesh.dev. Performs deep research, strategic planning, and writes authentic, high-converting 2200-3500+ word technical articles with zero AI detection, strong conversion CTAs, proper SEO, schema markup, and full Supabase integration.
---

# Skill: create-blog-content (Enhanced v2)

Use this skill when the user wants to create, rewrite, or expand a blog post. This skill ensures the agent follows a strict research → planning → writing → optimization → Supabase update workflow.

---

## Step 1: Research & Planning (Mandatory)

Pehle yeh steps follow karo, bina iske article mat likho:

### 1.1 Database Check
- Supabase table `blog_posts` mein target post dhundo (using `slug`).
- Poora row read karo, especially ye columns:
  - `title`, `slug`, `excerpt`, `content`, `category`, `tags`
  - `seo_title`, `seo_description`, `meta_description`
  - `faq_schema`, `published_at`

### 1.2 Topic Research (Beyond Basic Search)
- Primary keyword + secondary keywords research karo.
- Top 8-10 ranking articles analyze karo (structure, headings, depth).
- Real technical details dhundo (code examples, best practices, limitations).
- Recent updates check karo (2026 ke hisaab se).

### 1.3 Content Planning
Article ka structure pehle plan karo:

- **Hook** (Pain point + relevance)
- **Comparison Table** (SaaS tools vs Custom n8n/Supabase)
- **Core Technical Content** (Step-by-step, real examples)
- **Internal Linking** (Minimum 6-8 relevant Smesh.dev pages)
- **Conversion CTAs** (2-3 strategically placed)
- **Key Takeaways**
- **Strong Closing + CTA**

---

## Step 2: Strict SEO & Meta Rules (2026 Standards)

| Element              | Column              | Length                  | Rules |
|----------------------|---------------------|-------------------------|-------|
| Article Title (H1)   | `title`             | Already in DB           | **Never repeat in content** |
| SEO Title            | `seo_title`         | 50-60 characters        | Keyword front-load + Brand |
| Meta Description     | `seo_description`   | 140-160 characters      | Benefit + CTA focused |
| Excerpt              | `excerpt`           | 40-60 words             | For listing + AI engines |
| FAQ Schema           | `faq_schema`        | JSON Array              | Only in database column |

**Rules:**
- `title` column ka content markdown mein **H1** ke roop mein mat likho.
- `seo_title` aur `seo_description` ko tightly optimize karo.
- Har post mein **unique** title rakho (duplicate titles avoid karo).

---

## Step 3: Writing Rules (Human + High Quality)

### Writing Style:
- Senior engineer/consultant ki tarah likho.
- Natural language use karo. Short + medium length sentences mix karo.
- **Banned AI Words**: Delve, Testament, Furthermore, Moreover, In conclusion, Embark, Revolutionize, Game-changer, etc.
- Real technical depth do (code, configurations, trade-offs, limitations).

### Formatting:
- Proper H2, H3 headings
- Tables, bullet points, code blocks
- `<aside>` tags for important callouts
- High-quality, relevant images with proper **alt text**

### Internal Linking (Mandatory):
Har article mein ye pages naturally link karo:
- `/services/workflow-automation/`
- `/services/ai-support-chatbots/`
- `/services/whatsapp-automation/`
- `/services/dashboards-internal-tools/`
- Relevant resource pages (e.g. `/resources/n8n-lead-router-workflow/`)

---

## Step 4: Conversion Funnel Structure

Har blog post mein yeh funnel follow karo:

1. **Opening Hook** — Real business pain point
2. **Problem Deep Dive** — Kyun current solutions kaafi nahi
3. **Solution** — Technical walkthrough with examples
4. **Strategic CTAs** — 2-3 baar (Free Audit, specific service, resource download)
5. **Strong Closing** — Final value + clear next step

---

## Step 5: Supabase Integration (Final Step)

Jab article complete ho jaye:

1. `content` column mein final markdown update karo.
2. `seo_title`, `seo_description`, `excerpt` update karo.
3. `faq_schema` column mein JSON format mein FAQs daalo (markdown mein mat likho).
4. `published_at` aur `updated_at` properly set karo.
5. Agar naya post hai to `slug` aur `title` bhi set karo.

**Note**: Agent ko sirf Supabase table update karni hai. Astro automatically us data se blog post render karega.

---

## Step 6: Quality Checklist (Before Finalizing)

Har article submit karne se pehle ye check karo:

- [ ] Title duplicate nahi hai
- [ ] SEO Title 50-60 characters ke andar hai
- [ ] Meta Description 140-160 characters mein hai
- [ ] Minimum 6-8 internal links diye hain
- [ ] Images ke saath proper alt text hai
- [ ] AI fluff words avoid kiye hain
- [ ] Technical depth hai (code/configs/examples)
- [ ] Conversion CTAs strategically placed hain
- [ ] FAQs `faq_schema` column mein JSON format mein hain
- [ ] Content natural aur human-like hai

---

## Final Instruction

Jab bhi yeh skill use ho:
- Pehle research + planning karo
- Phir high-quality, authentic content likho
- Last mein Supabase table properly update karo

Is skill ka maqsad hai ke har blog post **consistent, SEO optimized, conversion-focused**, aur **manually minimal effort** wala ho.