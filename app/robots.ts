import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/seo';

// Emitted as a static robots.txt by `output: 'export'`.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/privacy-policy/', '/terms/'] }],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  };
}
