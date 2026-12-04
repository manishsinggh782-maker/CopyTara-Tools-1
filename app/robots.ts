import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/search?',
          '/*/search?',
          '/favorites',
          '/*/favorites',
          '/recently-used',
          '/*/recently-used',
        ],
      },
      {
        userAgent: 'Mediapartners-Google',
        allow: '/',
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}

