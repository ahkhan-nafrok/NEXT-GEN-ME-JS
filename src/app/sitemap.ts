// app/sitemap.ts
//
// Next.js App Router sitemap — auto-generates /sitemap.xml at build time.
// This is the correct approach for Next.js 13+ (not a static XML file).
//
// IMPORTANT FIXES vs the previous sitemap.xml:
//   1. Removed anchor fragment URLs (#about, #projects etc) — Google ignores
//      them and Search Console flags them as errors. They are NOT separate pages.
//   2. Removed external domain URLs (nafrok.com, aixrobo.com) — you cannot
//      include URLs you don't own in your sitemap. Google will distrust the file.
//   3. Single-page site = single URL in sitemap. That's correct and expected.
//
// If you add separate pages later (e.g. /blog, /nafrok, /research),
// add them to the array below.

import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.ahkhan.online",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}