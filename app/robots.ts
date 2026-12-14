import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';

/**
 * Konfigurasi Robots Next.js
 *
 * Memblokir seluruh route non-publik dan sub-brand / our-business dari perayapan bot
 * agar tidak diindeks di hasil pencarian Google/mesin pencari lainnya.
 */
export default function robots(): MetadataRoute.Robots {
  const disallowPaths = [
    '/api/*',
    '/admin/',
    '/crm',
    '/crm/',
    '/portal',
    '/portal/',
    '/feedback',
    '/feedback/',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowPaths,
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: disallowPaths,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
