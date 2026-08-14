/**
 * Brand constants, navigation and contact details.
 *
 * Single source of truth for every company fact that appears on the public
 * site. Investor-only figures (budget, fundraising status, exact headcount,
 * unit economics) are deliberately absent and must not be added here.
 */

export const SITE = {
  name: 'GrowSpot',
  legalName: 'GrowSpot',
  category: 'Digital growth company',
  base: 'Bangalore, Karnataka, India',

  /** Brand promise. */
  tagline:
    'Everything your business needs to build, manage and grow its online presence — in one coordinated team.',

  /** Positioning statement. */
  positioning:
    'GrowSpot helps service businesses turn their online presence into a structured enquiry system. We find where growth is leaking, strengthen the brand and website, activate the right channels, and track what actually produces qualified business opportunities.',

  /**
   * Canonical origin. No custom domain is registered yet — set
   * NEXT_PUBLIC_SITE_URL for whichever host is being tested (Vercel preview,
   * GitHub Pages) and change it once when the real domain is connected.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),

  ogImage: '/og/og-default.png',
  locale: 'en_IN',
} as const;

export const CONTACT = {
  phone: '+91 6363583264',
  /** E.164, for tel: links and structured data. */
  phoneHref: '+916363583264',
  email: 'growspot.digital@gmail.com',
  addressLocality: 'Bangalore',
  addressRegion: 'Karnataka',
  addressCountry: 'IN',
  addressLabel: 'Bangalore, Karnataka',
  addressLabelFull: 'Bangalore, Karnataka, India',
  /** Approximate city centroid — used for LocalBusiness geo only, not a map embed. */
  geo: { latitude: 12.9716, longitude: 77.5946 },
} as const;

export const PRIMARY_CTA = {
  label: 'Book a Growth Leak Audit',
  href: '/contact',
} as const;

export type NavItem = { label: string; href: string };

/**
 * Every primary nav item stays visible at all breakpoints — there is no
 * hamburger, kebab or off-canvas drawer anywhere in this site.
 */
export const NAV: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Method', href: '/method' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_COMPANY_LINKS: readonly NavItem[] = [
  { label: 'The SPOT Method', href: '/method' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const LEGAL_LINKS: readonly NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms', href: '/terms' },
] as const;

/**
 * Social profiles. TODO: handles have not been supplied yet — replace the '#'
 * placeholders with real profile URLs before launch, or remove the links.
 */
export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
] as const;

/**
 * Stated plainly on the site because it builds trust. Not to be softened into
 * a testimonial-shaped claim.
 */
export const WILL_NOT_PROMISE: readonly string[] = [
  'Guaranteed leads, sales, rankings, or return on ad spend.',
  'Invented results or case studies.',
  "Services the team can't deliver reliably.",
  'Advertising before the offer, landing page and tracking are actually ready.',
] as const;

export type AudienceSegment = { label: string; value: string };

/** Who GrowSpot works with — also the /contact dropdown options. */
export const AUDIENCE_SEGMENTS: readonly AudienceSegment[] = [
  { label: 'Education & Training', value: 'education-training' },
  { label: 'Consultancies & Professional Services', value: 'consultancies-professional' },
  { label: 'Interior, Real Estate & Home Services', value: 'interior-realestate-home' },
  { label: 'Healthcare & Wellness', value: 'healthcare-wellness' },
  { label: 'B2B Service Firms & Local Specialists', value: 'b2b-local-specialists' },
] as const;

export const QUALIFICATION_NOTE =
  'GrowSpot works best with businesses that have a real, identifiable service, a genuine digital gap we can diagnose, and the operational capacity to respond to enquiries once they start coming in.';
