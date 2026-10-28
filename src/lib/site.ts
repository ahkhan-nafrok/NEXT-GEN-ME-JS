// src/lib/site.ts
// Single source of truth. A future domain change = edit SITE_URL only.

export const SITE_URL = 'https://ahmedhussainkhan.me';

// Full ISO 8601 datetimes WITH time and timezone (IST, +05:30).
// Google's Profile page validator rejects bare dates like "2026-10-27".
// Bump LAST_MODIFIED whenever page content meaningfully changes.
// Used for schema dateModified and sitemap lastmod.
export const LAST_MODIFIED = '2026-10-28T00:00:00+05:30';
export const SITE_CREATED = '2024-01-01T00:00:00+05:30';

export const SITE = {
  name: 'A H Khan',
  fullName: 'Ahmed Hussain Khan',
  title: 'A H Khan — AI & Robotics Researcher Portfolio',
  email: 'ahkhan.nafrok@gmail.com',
  twitterHandle: '@AHMEDAlp15',
  locale: 'en-US',
  city: 'Bangalore',
  region: 'Karnataka',
  country: 'IN',
} as const;

export const ORGS = {
  nafrok: {
    name: 'NAFROK',
    url: 'https://www.nafrok.com',
    email: 'contact.nafrok@gmail.com',
    phone: '+918050106590',
  },
  aixrobo: {
    name: 'AIxRobo',
    url: 'https://aixrobo.com',
  },
} as const;

export const SOCIAL = {
  linkedin: 'https://linkedin.com/in/ahmedhussainkhan',
  github: 'https://github.com/ahkhan-nafrok',
  twitter: 'https://twitter.com/AHMEDAlp15',
} as const;

/** absoluteUrl('/blog') → https://ahmedhussainkhan.me/blog */
export function absoluteUrl(path = ''): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}