// src/app/sitemap.ts
import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog';
import { LAST_MODIFIED, absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const published = blogPosts
    .filter((p) => p.published)
    .sort((a, b) => b.date.localeCompare(a.date));

  // /blog is only as fresh as its newest post.
  const blogLastMod = published[0]?.date ?? LAST_MODIFIED;

  return [
    { url: absoluteUrl('/'), lastModified: LAST_MODIFIED },
    { url: absoluteUrl('/blog'), lastModified: blogLastMod },
    ...published.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.date,
    })),
  ];
}