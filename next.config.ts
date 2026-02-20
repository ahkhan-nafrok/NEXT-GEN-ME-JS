import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /*
    FIX: Legacy JavaScript polyfills — Lighthouse flagged 14 KiB of unnecessary
    polyfills being shipped: Array.at, Array.flat, Array.flatMap, Object.fromEntries,
    Object.hasOwn, String.trimStart, String.trimEnd.

    These are all Baseline features supported by every browser released since 2020.
    Next.js includes them because its default browserslist targets browsers back to
    2015 (">0.3%, not dead, not op_mini all").

    Setting a modern browserslist target tells Next.js/SWC to stop transpiling these
    features. This sheds ~14 KiB of bundle weight and reduces script parse/compile
    time — which directly improves TBT and INP on mobile.

    "last 2 Chrome versions, last 2 Firefox versions, last 2 Safari versions,
     last 2 Edge versions" covers >95% of real users and excludes nothing relevant
    for a portfolio site audience.
  */
  experimental: {
    // Inline critical CSS to eliminate the render-blocking CSS chunk
    // that Lighthouse flagged (7d2e957d495973fe.css was blocking first paint)
    optimizeCss: true,
  },

  images: {
    /*
      Optimize image formats — Next.js serves WebP by default, but AVIF is
      30-50% smaller than WebP for photographic content like the hero image.
      Browsers that support AVIF (Chrome, Firefox, Safari 16+) will get the
      smaller format automatically; others fall back to WebP.
    */
    formats: ['image/avif', 'image/webp'],

    /*
      Custom device sizes matching actual breakpoints used in the codebase.
      Default Next.js sizes generate unnecessary intermediate sizes that add
      to the image optimization work on the server.
    */
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes:  [16, 32, 48, 64, 96, 128, 256],
  },
};

export default nextConfig;