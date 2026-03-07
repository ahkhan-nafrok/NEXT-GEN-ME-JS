// PATH: src/data/blog.ts
// Add posts to the blogPosts array as you write them.
// The commented example below shows the shape each post should follow.

export type BlogCategory =
  | 'AI & Machine Learning'
  | 'Robotics & Drones'
  | 'LLM Research'
  | 'Web Development'
  | 'Hardware & Systems';

export type BlogPost = {
  slug: string;           // URL slug — e.g. "roi-in-llms" → /blog/roi-in-llms
  title: string;          // H1 of the post and <title> tag
  description: string;    // Meta description — aim for 140–155 chars
  date: string;           // ISO 8601 — "2026-03-15"
  category: BlogCategory;
  tags: string[];         // Show as tag chips + used in BlogPosting schema keywords
  readTime: number;       // Estimated read time in minutes
  published: boolean;     // false = draft, won't render publicly
};

// ─── Posts ─────────────────────────────────────────────────────────────────
// Add each post here once it's written. Example:
//
// {
//   slug:        'roi-in-llms',
//   title:       'ROI in LLMs: Why Most Businesses Shouldn\'t Deploy Large Language Models',
//   description: 'An honest look at LLM deployment economics — energy costs, latency trade-offs, and why a fine-tuned smaller model often outperforms GPT-4 at a fraction of the cost.',
//   date:        '2026-03-15',
//   category:    'LLM Research',
//   tags:        ['LLM', 'AI Economics', 'Machine Learning', 'ROI', 'SLM'],
//   readTime:    8,
//   published:   true,
// },

export const blogPosts: BlogPost[] = [];

// ─── Categories ─────────────────────────────────────────────────────────────
// Shown as topic chips on the blog listing page.
// Each category name is already a keyword cluster for topical authority.
export const blogCategories: BlogCategory[] = [
  'AI & Machine Learning',
  'Robotics & Drones',
  'LLM Research',
  'Web Development',
  'Hardware & Systems',
];
