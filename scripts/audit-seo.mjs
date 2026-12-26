// Automated Technical SEO & HTML Quality Audit for dist/
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const siteOrigin = 'https://smesh.dev';

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out.sort();
}

const htmlFiles = walk(distDir).filter(f => !f.includes('/images/resources/')).filter(f => {
  const html = fs.readFileSync(f, 'utf8');
  return !(html.includes('http-equiv="refresh"') && html.includes('noindex, follow'));
}); // skip concept sample standalone html and legacy redirect pages
const issues = [];
const titles = new Map();
const descs = new Map();
const summary = {
  pages: htmlFiles.length,
  schemas: 0,
  schemaErrors: 0,
  brokenLinks: 0,
  missingAssets: 0,
  titleIssues: 0,
  descIssues: 0,
  h1Issues: 0,
  headingSkips: 0,
  imgNoAlt: 0,
  imgNoDims: 0,
  ogMissing: 0,
  canonicalIssues: 0,
  upcomingHits: 0,
  bannedHits: 0,
  privateEmailHits: 0,
};

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&middot;/g, '·');
}

function getAttr(tag, attr) {
  const re = new RegExp('\\b' + attr + '=["\']([^"\']*)["\']', 'i');
  const m = tag.match(re);
  return m ? decodeEntities(m[1]) : null;
}

const pageUrls = new Set();
const pageMap = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const urlPath = rel === 'index.html' ? '/' : rel === '404.html' ? '/404/' : '/' + rel.replace(/index\.html$/, '');
  pageUrls.add(urlPath);
  pageMap.set(urlPath, file);
}

const allLinks = [];

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const urlPath = rel === 'index.html' ? '/' : rel === '404.html' ? '/404/' : '/' + rel.replace(/index\.html$/, '');
  const is404 = rel === '404.html';
  const html = fs.readFileSync(file, 'utf8');

  // lang="en"
  if (!/<html[^>]*\blang=["']en["']/i.test(html)) {
    issues.push({ page: urlPath, type: 'a11y', msg: 'Missing lang="en" on <html>' });
  }

  // title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1].trim()) : '';
  if (!title) {
    summary.titleIssues++;
    issues.push({ page: urlPath, type: 'title', msg: 'Missing <title>' });
  } else {
    if (title.length < 25 || title.length > 70) {
      summary.titleIssues++;
      issues.push({ page: urlPath, type: 'title-len', msg: `Title length ${title.length}: "${title}"` });
    }
    if (titles.has(title)) {
      summary.titleIssues++;
      issues.push({ page: urlPath, type: 'title-dup', msg: `Duplicate title with ${titles.get(title)}` });
    }
    titles.set(title, urlPath);
  }

  // meta description
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  let desc = '';
  let hasNoindex = false;
  let ogImage = '';
  let ogType = '';
  let ogTitle = '';
  let ogDesc = '';
  let ogUrl = '';
  let twCard = '';
  for (const tag of metaTags) {
    const name = (getAttr(tag, 'name') || '').toLowerCase();
    const prop = (getAttr(tag, 'property') || '').toLowerCase();
    const content = getAttr(tag, 'content') || '';
    if (name === 'description') desc = content;
    if (name === 'robots' && content.includes('noindex')) hasNoindex = true;
    if (prop === 'og:image') ogImage = content;
    if (prop === 'og:type') ogType = content;
    if (prop === 'og:title') ogTitle = content;
    if (prop === 'og:description') ogDesc = content;
    if (prop === 'og:url') ogUrl = content;
    if (name === 'twitter:card') twCard = content;
  }

  if (!desc) {
    summary.descIssues++;
    issues.push({ page: urlPath, type: 'desc', msg: 'Missing meta description' });
  } else {
    if (!is404 && (desc.length < 110 || desc.length > 165)) {
      summary.descIssues++;
      issues.push({ page: urlPath, type: 'desc-len', msg: `Desc length ${desc.length}: "${desc.slice(0, 70)}..."` });
    }
    if (descs.has(desc)) {
      summary.descIssues++;
      issues.push({ page: urlPath, type: 'desc-dup', msg: `Duplicate description with ${descs.get(desc)}` });
    }
    descs.set(desc, urlPath);
  }

  if (is404 && !hasNoindex) {
    issues.push({ page: urlPath, type: 'robots', msg: '404 missing noindex' });
  }

  // canonical
  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  let canonical = '';
  for (const tag of linkTags) {
    if ((getAttr(tag, 'rel') || '').toLowerCase() === 'canonical') canonical = getAttr(tag, 'href') || '';
  }
  const expectedCanonical = siteOrigin + urlPath;
  if (!is404) {
    if (canonical !== expectedCanonical) {
      summary.canonicalIssues++;
      issues.push({ page: urlPath, type: 'canonical', msg: `Expected ${expectedCanonical}, got "${canonical}"` });
    }
  } else if (canonical) {
    summary.canonicalIssues++;
    issues.push({ page: urlPath, type: 'canonical', msg: '404 should not have canonical' });
  }

  // OG & Twitter
  if (!ogImage || !ogTitle || !ogDesc || !ogUrl || !ogType || twCard !== 'summary_large_image') {
    summary.ogMissing++;
    issues.push({ page: urlPath, type: 'og', msg: `Incomplete OG/Twitter: image=${!!ogImage} title=${!!ogTitle} desc=${!!ogDesc} url=${!!ogUrl} type=${ogType} tw=${twCard}` });
  }
  if (ogImage.startsWith(siteOrigin)) {
    const ogLocal = path.join(distDir, ogImage.slice(siteOrigin.length));
    if (!fs.existsSync(ogLocal)) {
      summary.ogMissing++;
      issues.push({ page: urlPath, type: 'og-404', msg: `Missing OG image file: ${ogImage}` });
    }
  }
  if (urlPath.startsWith('/blog/') && urlPath !== '/blog/' && ogType !== 'article') {
    issues.push({ page: urlPath, type: 'og-type', msg: `Blog post og:type should be article, got ${ogType}` });
  }

  // JSON-LD
  const ldMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  let ldTypes = [];
  for (const m of ldMatches) {
    summary.schemas++;
    try {
      const parsed = JSON.parse(m[1]);
      if (parsed['@type']) ldTypes.push(parsed['@type']);
      const str = JSON.stringify(parsed);
      if (/AggregateRating|"Review"/i.test(str)) {
        issues.push({ page: urlPath, type: 'schema-fake', msg: 'Forbidden AggregateRating/Review schema detected' });
      }
    } catch (e) {
      summary.schemaErrors++;
      issues.push({ page: urlPath, type: 'schema-err', msg: `Invalid JSON-LD: ${e.message}` });
    }
  }
  if (urlPath.startsWith('/blog/') && urlPath !== '/blog/' && !ldTypes.includes('BlogPosting')) {
    issues.push({ page: urlPath, type: 'schema-blog', msg: 'Missing BlogPosting JSON-LD' });
  }
  if (urlPath === '/blog/' && !ldTypes.includes('Blog')) {
    issues.push({ page: urlPath, type: 'schema-blog', msg: `/blog/ uses ${ldTypes.join(',')} (no Blog schema)` });
  }

  // Headings (strip script/style)
  const bodyHtml = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  const headings = [...bodyHtml.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => ({
    level: Number(m[1][1]),
    text: decodeEntities(m[2].replace(/<[^>]+>/g, '')).trim().replace(/\s+/g, ' '),
  }));
  const h1Count = headings.filter(h => h.level === 1).length;
  if (h1Count !== 1) {
    summary.h1Issues++;
    issues.push({ page: urlPath, type: 'h1', msg: `Expected 1 H1, found ${h1Count}` });
  }
  for (let i = 1; i < headings.length; i++) {
    if (headings[i].level > headings[i - 1].level + 1) {
      summary.headingSkips++;
      issues.push({ page: urlPath, type: 'h-skip', msg: `Heading jump h${headings[i - 1].level}->h${headings[i].level}: "${headings[i].text.slice(0, 50)}"` });
    }
  }

  // Images
  const imgs = bodyHtml.match(/<img\b[^>]*>/gi) || [];
  for (const img of imgs) {
    const src = getAttr(img, 'src') || '';
    const alt = getAttr(img, 'alt');
    const w = getAttr(img, 'width');
    const h = getAttr(img, 'height');
    if (alt === null) {
      summary.imgNoAlt++;
      issues.push({ page: urlPath, type: 'img-alt', msg: `Missing alt on ${src}` });
    }
    if (!w || !h) {
      summary.imgNoDims++;
      issues.push({ page: urlPath, type: 'img-dims', msg: `Missing width/height on ${src}` });
    }
    if (src.startsWith('/')) {
      const local = path.join(distDir, src.split('?')[0].split('#')[0]);
      if (!fs.existsSync(local)) {
        summary.missingAssets++;
        issues.push({ page: urlPath, type: 'asset-404', msg: `Missing img: ${src}` });
      }
    }
  }

  // Video poster & source check
  const mediaTags = bodyHtml.match(/<(video|source)\b[^>]*>/gi) || [];
  for (const tag of mediaTags) {
    for (const attr of ['src', 'poster']) {
      const val = getAttr(tag, attr);
      if (val && val.startsWith('/')) {
        const local = path.join(distDir, val.split('?')[0]);
        if (!fs.existsSync(local)) {
          summary.missingAssets++;
          issues.push({ page: urlPath, type: 'media-404', msg: `Missing ${attr}: ${val}` });
        }
      }
    }
  }

  // Internal links & anchors
  const anchors = [...bodyHtml.matchAll(/<a\b[^>]*>/gi)].map(m => getAttr(m[0], 'href') || '');
  for (const href of anchors) {
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
      if (href.startsWith(siteOrigin)) {
        allLinks.push({ from: urlPath, href: href.slice(siteOrigin.length) || '/' });
      }
      continue;
    }
    allLinks.push({ from: urlPath, href });
  }

  // Text checks
  const textOnly = decodeEntities(bodyHtml.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  if (urlPath.startsWith('/blog/') && /\b(upcoming|coming soon)\b/i.test(textOnly)) {
    summary.upcomingHits++;
    issues.push({ page: urlPath, type: 'upcoming', msg: 'Contains "upcoming" or "coming soon"' });
  }
  if (/\b(n8n|zapier|supabase|automation agency)\b/i.test(textOnly)) {
    summary.bannedHits++;
    issues.push({ page: urlPath, type: 'banned', msg: 'Contains banned keyword' });
  }
  if (/oxixxa@gmail\.com/i.test(html)) {
    summary.privateEmailHits++;
    issues.push({ page: urlPath, type: 'private-email', msg: 'Exposes private email oxixxa@gmail.com' });
  }
}

// Check internal links
for (const { from, href } of allLinks) {
  if (href.startsWith('#')) {
    const id = href.slice(1);
    const html = fs.readFileSync(pageMap.get(from), 'utf8');
    if (id && !new RegExp('id=["\']' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\']').test(html)) {
      summary.brokenLinks++;
      issues.push({ page: from, type: 'broken-hash', msg: `Missing anchor ${href}` });
    }
    continue;
  }
  const [rawP, hash] = href.split('#');
  const cleanP = rawP.split('?')[0];
  if (!cleanP.startsWith('/')) continue;
  // Static file?
  const asFile = path.join(distDir, cleanP);
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) continue;
  const norm = cleanP.endsWith('/') ? cleanP : cleanP + '/';
  if (!pageMap.has(norm)) {
    summary.brokenLinks++;
    issues.push({ page: from, type: 'broken-link', msg: `Broken link ${href}` });
    continue;
  }
  if (cleanP !== norm && !cleanP.endsWith('/')) {
    issues.push({ page: from, type: 'trailing-slash', msg: `Missing trailing slash on internal link: ${href}` });
  }
  if (hash) {
    const targetHtml = fs.readFileSync(pageMap.get(norm), 'utf8');
    if (!new RegExp('id=["\']' + hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\']').test(targetHtml)) {
      summary.brokenLinks++;
      issues.push({ page: from, type: 'broken-hash', msg: `Missing anchor #${hash} on ${norm}` });
    }
  }
}

console.log('SUMMARY:', JSON.stringify(summary, null, 2));
console.log('TOTAL ISSUES:', issues.length);
const byType = {};
for (const i of issues) byType[i.type] = (byType[i.type] || 0) + 1;
console.log('BY TYPE:', JSON.stringify(byType, null, 2));
for (const i of issues) console.log(`[${i.type}] ${i.page}: ${i.msg}`);
