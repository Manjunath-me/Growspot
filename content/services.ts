/**
 * The seven services with dedicated routes, plus the four-tier overview.
 *
 * Each service is a distinct high-intent search term, which is why it gets its
 * own URL rather than an accordion row on the hub. Pages are deliberately short
 * — intro, included, who it's for, method fit, CTA.
 */

export type ServiceSlug =
  | 'web-development'
  | 'branding'
  | 'social-media-marketing'
  | 'meta-ads'
  | 'google-ads'
  | 'seo'
  | 'product-photography';

export type Service = {
  slug: ServiceSlug;
  /** Full page H1 / detail-page name. */
  name: string;
  /** Compact label for cards, tiers and the footer. */
  shortName: string;
  tier: TierId;
  icon:
    | 'code-xml'
    | 'palette'
    | 'share-2'
    | 'megaphone'
    | 'search'
    | 'line-chart'
    | 'camera';
  intro: string;
  included: readonly string[];
  whoFor: string;
  methodFit: string;
  meta: { title: string; description: string };
};

export type TierId = 'entry' | 'growth' | 'production' | 'strategic';

export type Tier = {
  id: TierId;
  name: string;
  description: string;
  /** Capabilities in this tier. `slug` is present only where a page exists. */
  items: readonly { label: string; slug?: ServiceSlug }[];
};

/**
 * Tiers list GrowSpot's full capability set. Several capabilities intentionally
 * have no dedicated page — they are delivered inside an engagement rather than
 * bought as a standalone line item, and a thin page would be filler.
 */
export const TIERS: readonly Tier[] = [
  {
    id: 'entry',
    name: 'Entry',
    description: 'Where most engagements start: the trust and usability foundation.',
    items: [
      { label: 'Website Development', slug: 'web-development' },
      { label: 'Brand Identity', slug: 'branding' },
      { label: 'Social Media Management', slug: 'social-media-marketing' },
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'Controlled demand generation, once the foundation can handle it.',
    items: [
      { label: 'Meta Ads', slug: 'meta-ads' },
      { label: 'Google Ads', slug: 'google-ads' },
      { label: 'SEO', slug: 'seo' },
      { label: 'Campaign & Conversion Optimization' },
    ],
  },
  {
    id: 'production',
    name: 'Production',
    description: 'Proof and creative assets that support the system, not filler content.',
    items: [
      { label: 'Product Photography & Shoots', slug: 'product-photography' },
      { label: 'Video' },
      { label: 'Graphic Design' },
      { label: 'Landing Pages' },
    ],
  },
  {
    id: 'strategic',
    name: 'Strategic',
    description: 'The diagnostic layer that decides what actually gets built.',
    items: [
      { label: 'Brand Strategy' },
      { label: 'Growth Leak Audit' },
      { label: 'Digital Growth Planning' },
    ],
  },
] as const;

export const SERVICES: readonly Service[] = [
  {
    slug: 'web-development',
    name: 'Web Development',
    shortName: 'Web Development',
    tier: 'entry',
    icon: 'code-xml',
    intro:
      'Your website is usually the first — and most honest — impression of your business. GrowSpot builds and redesigns business websites and landing pages that are fast, mobile-first, and structured around a clear call to action, not just “looks good.”',
    included: [
      'New business websites',
      'Website redesigns',
      'Landing pages for campaigns',
      'WordPress and custom builds',
      'Ongoing maintenance, updates and technical support',
    ],
    whoFor:
      'Businesses whose current site is slow, outdated, hard to navigate on mobile, or simply isn’t generating enquiries.',
    methodFit:
      'Almost every engagement starts here or at Brand Management — trust and usability are the foundation everything else relies on.',
    meta: {
      title: 'Web Development in Bangalore — GrowSpot',
      description:
        'Fast, mobile-first business websites and landing pages built around a clear call to action — not just looks. WordPress and custom builds, Bangalore.',
    },
  },
  {
    slug: 'branding',
    name: 'Brand Management',
    shortName: 'Brand Management',
    tier: 'entry',
    icon: 'palette',
    intro:
      'Inconsistent visuals and messaging across your website, social media and sales conversations quietly erode trust before a customer ever reaches out. GrowSpot builds and manages the identity, message and guidelines that keep your brand consistent everywhere it shows up.',
    included: [
      'Brand positioning and messaging',
      'Visual identity (logo systems, color, type)',
      'Brand guidelines',
      'Brand audits',
      'Ongoing brand management for consistency across channels',
    ],
    whoFor:
      'Businesses with a brand that feels dated, inconsistent, or hard to explain in one sentence.',
    methodFit:
      'Feeds directly into the Positioning and Brand Trust lenses of the Growth Leak Audit.',
    meta: {
      title: 'Brand Management in Bangalore — GrowSpot',
      description:
        'Brand positioning, visual identity and guidelines that keep your message consistent across website, social media and sales conversations.',
    },
  },
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing & Management',
    shortName: 'Social Media Marketing',
    tier: 'entry',
    icon: 'share-2',
    intro:
      'Posting frequently without a clear customer journey or conversion objective builds reach, not business. GrowSpot plans and manages social content with a defined purpose — authority, education, trust or retargeting — behind every post.',
    included: [
      'Content strategy and calendars',
      'Design and short-form video',
      'Publishing and community management',
      'Performance review and iteration',
    ],
    whoFor:
      'Businesses posting inconsistently, or consistently without results to show for it.',
    methodFit:
      'Sits in the Activate phase of the 90-Day system, once positioning and website are ready to receive the attention social media generates.',
    meta: {
      title: 'Social Media Marketing in Bangalore — GrowSpot',
      description:
        'Social content planned around a real customer journey — authority, education, trust or retargeting behind every post, not posting for its own sake.',
    },
  },
  {
    slug: 'meta-ads',
    name: 'Meta Ads',
    shortName: 'Meta Ads',
    tier: 'growth',
    icon: 'megaphone',
    intro:
      'Paid traffic sent into an unclear landing page with poor tracking is one of the fastest ways to waste a marketing budget. GrowSpot only activates Meta advertising once the offer, landing destination and tracking are actually ready.',
    included: [
      'Campaign strategy and audience definition',
      'Ad creative aligned to your brand',
      'Landing page alignment',
      'Tracking setup',
      'Reporting against qualified enquiries, not just clicks',
    ],
    whoFor:
      'Businesses with a working enquiry system that’s ready for controlled, measured demand generation.',
    methodFit: 'Growth-tier — activated after the Repair phase, never before.',
    meta: {
      title: 'Meta Ads in Bangalore — GrowSpot',
      description:
        'Meta advertising activated only once your offer, landing page and tracking are ready — reported against qualified enquiries, not just clicks.',
    },
  },
  {
    slug: 'google-ads',
    name: 'Google Ads',
    shortName: 'Google Ads',
    tier: 'growth',
    icon: 'search',
    intro:
      'Search intent is one of the highest-quality traffic sources available — if the page it lands on is built to convert it. GrowSpot builds and manages Google Ads campaigns tied to measurable enquiry outcomes.',
    included: [
      'Keyword and intent research',
      'Campaign structure and bidding strategy',
      'Ad copy and extensions',
      'Landing page alignment',
      'Conversion tracking and reporting',
    ],
    whoFor:
      'Businesses in high-intent, high-consideration categories (consultancies, home services, education) where people actively search before buying.',
    methodFit: 'Growth-tier, same readiness checks as Meta Ads.',
    meta: {
      title: 'Google Ads in Bangalore — GrowSpot',
      description:
        'Google Ads campaigns tied to measurable enquiry outcomes: intent research, campaign structure, landing page alignment and conversion tracking.',
    },
  },
  {
    slug: 'seo',
    name: 'SEO',
    shortName: 'SEO',
    tier: 'growth',
    icon: 'line-chart',
    intro:
      'SEO is a compounding channel, not a one-time fix. GrowSpot improves your search visibility with realistic, honest work — technical fixes, content aligned to real customer intent, and consistent measurement — with no promises of guaranteed rankings.',
    included: [
      'Technical SEO audits',
      'On-page optimization',
      'Local SEO for Bangalore and India-based service businesses',
      'Content aligned to customer search intent',
      'Ongoing tracking and reporting',
    ],
    whoFor:
      'Businesses that want durable, owned visibility rather than only relying on paid traffic.',
    methodFit:
      'Sits in the Visibility lens of the audit and the Activate phase of the 90-Day system.',
    meta: {
      title: 'SEO in Bangalore — GrowSpot',
      description:
        'Honest, compounding SEO — technical fixes, local search for Bangalore service businesses and content matched to real customer intent. No guarantees.',
    },
  },
  {
    slug: 'product-photography',
    name: 'Product Photography & Shoots',
    shortName: 'Product Photography',
    tier: 'production',
    icon: 'camera',
    intro:
      'Weak or inconsistent imagery undercuts even a strong brand and website. GrowSpot’s in-house photography and video capability produces the proof and creative assets your brand, website and ads actually need.',
    included: [
      'Product photography',
      'Service and space photography',
      'Short-form video content',
      'Ad creative production',
    ],
    whoFor:
      'Businesses whose current photos are inconsistent, outdated, or missing entirely.',
    methodFit: 'Production-tier — supports every other service rather than standing alone.',
    meta: {
      title: 'Product Photography in Bangalore — GrowSpot',
      description:
        'In-house product, service and space photography plus short-form video — the proof and ad creative your brand, website and campaigns actually need.',
    },
  },
] as const;

export const SERVICE_CTA = {
  text: 'Not sure which of these you actually need? Start with a Growth Leak Audit.',
  href: '/contact',
} as const;

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function servicesByTier(tier: TierId): readonly Service[] {
  return SERVICES.filter((s) => s.tier === tier);
}
