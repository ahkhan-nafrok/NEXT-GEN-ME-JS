// PATH: src/app/sitemap.ts
// REPLACE your existing sitemap.ts with this.
// Blog entries are generated dynamically from blogPosts — add a post to data/blog.ts
// and it appears in the sitemap on the next build automatically.
import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const blogEntries = blogPosts
    .filter((p) => p.published)
    .map((post) => ({
      url:              `https://www.ahkhan.online/blog/${post.slug}`,
      lastModified:     new Date(post.date),
      changeFrequency:  'monthly' as const,
      priority:         0.7,
    }));

  return [
    {
      url:             'https://www.ahkhan.online',
      lastModified:    new Date(),
      changeFrequency: 'monthly',
      priority:        1.0,
    },
    {
      url:             'https://www.ahkhan.online/blog',
      lastModified:    new Date(),
      changeFrequency: 'weekly',   // weekly = tells Google to re-check for new posts
      priority:        0.7,
    },
    ...blogEntries,
  ];
}