import { blogPosts } from '../data/blog';
import { site } from '../data/site';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const sorted = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const lastBuild = new Date(`${sorted[0].updatedAt}T08:00:00Z`).toUTCString();

  const items = sorted
    .map((post) => {
      const link = `${site.url}/blog/${post.slug}/`;
      const pubDate = new Date(`${post.publishedAt}T08:00:00Z`).toUTCString();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.description)}</description>
      <author>${site.email} (${site.founder})</author>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Smesh.dev Blog — Engineering &amp; AI Guides</title>
    <link>${site.url}/blog/</link>
    <description>Practical engineering guides from Haider Ali at Smesh.dev covering launch readiness, 14-day MVPs, AI enquiry replies, WhatsApp lead bots, internal ops consoles, and vertical video ads — each with inline diagrams and free downloadable templates.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
