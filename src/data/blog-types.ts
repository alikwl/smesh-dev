export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'code'; label: string; lang: string; code: string }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'callout'; label: string; text: string }
  | { type: 'diagram'; key: string; label: string; caption: string; alt: string };

export interface BlogResource {
  filename: string;
  title: string;
  format: string;
  description: string;
  includes: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  blocks: BlogBlock[];
}

export interface BlogPost {
  number: string;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  audience: string;
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD
  readingMinutes: number;
  tags: string[];
  ogSlug: string;
  ogTheme: 'cream' | 'navy';
  ogPose: 'welcome' | 'thinking' | 'pointing' | 'working' | 'celebrating' | 'sleepy' | 'confused';
  ogHeadline: string; // *word* italic emphasis for OG generator
  featuredAlt?: string;
  shortAnswer: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  resources?: BlogResource[];
  service: { href: string; label: string; pitch: string };
  demo: { href: string; label: string; note: string };
  walkthrough?: { href: string; label: string };
  relatedSlugs: string[];
}
