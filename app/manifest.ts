import type { MetadataRoute } from 'next';

import { SITE } from '@/content/site';
import { BRAND } from '@/lib/brand';

// Emitted as a static manifest.webmanifest file by `output: 'export'`.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.positioning,
    start_url: '/',
    display: 'standalone',
    background_color: BRAND.navy,
    theme_color: BRAND.navy,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      {
        src: '/icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
