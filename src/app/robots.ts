// app/robots.ts
//
// Next.js App Router robots — auto-generates /robots.txt at build time.
// This is cleaner than a static public/robots.txt because it's type-safe
// and co-located with your other route files.
//
// If you create any private routes later (e.g. /admin, /api/internal),
// add them to the disallow array.

import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // No disallow needed — this is a public portfolio with no private routes.
        // If you add API routes or admin pages, disallow them here:
        // disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: "https://www.ahkhan.online/sitemap.xml",
    // host directive is not in the MetadataRoute type but some search engines
    // respect it. Add it via the `host` field when Next.js supports it.
  };
}