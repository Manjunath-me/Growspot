/** Section-level copy for the home page. Capped at seven sections by design. */

export const HERO = {
  eyebrow: 'Digital growth partner · Bangalore',
  h1: 'Your online presence should generate business — not just attention.',
  subhead:
    'GrowSpot finds where growth is leaking across your brand, website and marketing, then builds one coordinated system that turns visitors into qualified enquiries.',
  primaryCta: { label: 'Book a Growth Leak Audit', href: '/contact' },
  secondaryCta: { label: 'See the SPOT Method', href: '/method' },
  microcopy: 'No guaranteed rankings. No inflated numbers. A clear, documented plan.',
} as const;

export const LEAK_SECTION = {
  kicker: 'Why most agency work doesn’t convert',
  heading: 'Businesses don’t usually have an activity problem. They have a leak problem.',
  intro:
    'Posting more, running more ads or redesigning a website in isolation rarely fixes growth. The real issue is usually a set of disconnected decisions — a brand message that doesn’t match the website, a form nobody follows up on, traffic sent to a page that was never built to convert. GrowSpot starts by finding exactly where that leak is, before recommending what to fix.',
} as const;

export const METHOD_SECTION = {
  kicker: 'The SPOT Method',
  heading: 'One system, four phases, one accountable team.',
  intro:
    'Every engagement — from a single audit to a full growth retainer — runs through the same repeatable method. It’s how we scope honestly, report clearly, and avoid selling you work you don’t need.',
  cta: { label: 'Read the full method', href: '/method' },
} as const;

export const SERVICES_SECTION = {
  kicker: 'What GrowSpot does',
  heading:
    'Every capability is activated by what your audit actually finds — not sold by default.',
  cta: { label: 'View all services', href: '/services' },
} as const;

export const AUDIENCE_SECTION = {
  kicker: 'Built for service businesses',
  heading:
    'If your customers call, message or book a meeting — not “add to cart” — this is built for you.',
  cta: { label: 'Book a Growth Leak Audit', href: '/contact' },
} as const;

export const DIFFERENTIATION_SECTION = {
  kicker: 'Why not just hire a freelancer or a big agency',
  heading: 'Most alternatives solve one part of the problem and leave you managing the rest.',
} as const;

export const FINAL_CTA = {
  heading: 'Start with a Growth Leak Audit, not a guess.',
  body: 'Book a short call. We’ll tell you honestly whether GrowSpot is the right fit before recommending anything.',
  cta: { label: 'Book a Growth Leak Audit', href: '/contact' },
} as const;
