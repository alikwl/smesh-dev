import type { BlogPost } from './blog-types';
import { blogPostsPart1 } from './blog-posts-1';
import { blogPostsPart2 } from './blog-posts-2';

export type { BlogBlock, BlogPost, BlogSection } from './blog-types';

export const blogPosts: BlogPost[] = [...blogPostsPart1, ...blogPostsPart2];

export const blogCategories: string[] = [
  'All',
  ...Array.from(new Set(blogPosts.map((p) => p.category))),
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getWordCount(post: BlogPost): number {
  const parts: string[] = [post.title, post.description, post.shortAnswer, ...post.keyTakeaways];
  for (const s of post.sections) {
    parts.push(s.heading);
    for (const b of s.blocks) {
      if (b.type === 'p' || b.type === 'callout') parts.push(b.text);
      else if (b.type === 'ul' || b.type === 'ol') parts.push(...b.items);
      else if (b.type === 'code') parts.push(b.code);
      else if (b.type === 'table') {
        parts.push(b.caption, ...b.headers);
        for (const row of b.rows) parts.push(...row);
      }
    }
  }
  return parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
}

export function formatBlogDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[(m || 1) - 1]} ${d}, ${y}`;
}
