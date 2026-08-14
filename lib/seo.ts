import type { Metadata } from 'next';

import { SITE } from '@/content/site';

/**
 * Canonical origin for metadataBase. Falls back to localhost so `next build`
 * never fails on a missing env var — set NEXT_PUBLIC_SITE_URL in the build
 * environment for correct absolute URLs.
 */
export const siteUrl = SITE.url;

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, siteUrl).toString();
}

type PageMetaInput = {
  title: string;
  description: string;
  /** Route path, e.g. '/services/seo'. Used for the canonical URL. */
  path: string;
};

/**
 * Builds per-route metadata with a canonical URL and OG/Twitter cards.
 * Titles are passed through verbatim rather than templated, so each stays
 * within the 60-character budget it was written to.
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: SITE.locale,
      title,
      description,
      url,
      images: [
        {
          url: SITE.ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${SITE.positioning.split('.')[0]}.`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE.ogImage],
    },
  };
}
