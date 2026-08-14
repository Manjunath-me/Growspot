import type { MetadataRoute } from 'next';

import { SERVICES } from '@/content/services';
import { absoluteUrl } from '@/lib/seo';

// Emitted as a static sitemap.xml by `output: 'export'`.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'monthly' },
    { path: '/method/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services/', priority: 0.9, changeFrequency: 'monthly' },
    ...SERVICES.map((service) => ({
      path: `/services/${service.slug}/`,
      priority: 0.8,
      changeFrequency: 'monthly' as const,
    })),
    { path: '/about/', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/contact/', priority: 0.9, changeFrequency: 'yearly' },
    // Legal pages are noindex, so they are deliberately left out.
  ];

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
