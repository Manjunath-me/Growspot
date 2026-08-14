import { CONTACT, SITE } from '@/content/site';
import type { Service } from '@/content/services';

import { absoluteUrl } from './seo';

/** Minimal structural type for JSON-LD nodes. */
export type JsonLd = Record<string, unknown>;

const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: CONTACT.addressLocality,
  addressRegion: CONTACT.addressRegion,
  addressCountry: CONTACT.addressCountry,
};

/** Organization — emitted once, on the root layout. */
export function organizationSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: SITE.name,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/brand/logo-horizontal-navy.png'),
    image: absoluteUrl(SITE.ogImage),
    description: SITE.positioning,
    slogan: SITE.tagline,
    address: postalAddress,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONTACT.phoneHref,
        email: CONTACT.email,
        areaServed: 'IN',
        availableLanguage: ['en'],
      },
    ],
  };
}

/** LocalBusiness — emitted on /contact. */
export function localBusinessSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': absoluteUrl('/contact/#localbusiness'),
    name: SITE.name,
    url: absoluteUrl('/contact/'),
    image: absoluteUrl(SITE.ogImage),
    description: SITE.positioning,
    telephone: CONTACT.phoneHref,
    email: CONTACT.email,
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CONTACT.geo.latitude,
      longitude: CONTACT.geo.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Bangalore' },
      { '@type': 'Country', name: 'India' },
    ],
    parentOrganization: { '@id': absoluteUrl('/#organization') },
  };
}

/** Service — emitted on each service detail page. */
export function serviceSchema(service: Service): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absoluteUrl(`/services/${service.slug}/#service`),
    name: service.name,
    description: service.meta.description,
    url: absoluteUrl(`/services/${service.slug}/`),
    serviceType: service.name,
    provider: { '@id': absoluteUrl('/#organization') },
    areaServed: [
      { '@type': 'City', name: 'Bangalore' },
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `What's included — ${service.name}`,
      itemListElement: service.included.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item },
      })),
    },
  };
}

/** BreadcrumbList — emitted on nested routes. */
export function breadcrumbSchema(
  crumbs: readonly { name: string; path: string }[],
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** WebSite — helps search engines resolve the site name. */
export function websiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    url: absoluteUrl('/'),
    name: SITE.name,
    description: SITE.positioning,
    publisher: { '@id': absoluteUrl('/#organization') },
    inLanguage: 'en-IN',
  };
}
