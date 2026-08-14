/** GrowSpot's stated values, used on /about. */

export type Value = {
  id: string;
  title: string;
  description: string;
  icon: 'lightbulb' | 'shield-check' | 'trending-up' | 'layers' | 'refresh-cw' | 'message-square';
};

export const VALUES: readonly Value[] = [
  {
    id: 'clarity',
    title: 'Clarity',
    description: 'We explain what’s being done, why it matters, and what happens next.',
    icon: 'lightbulb',
  },
  {
    id: 'ownership',
    title: 'Ownership',
    description:
      'We take responsibility for strategy, communication and execution — not just deliverables.',
    icon: 'shield-check',
  },
  {
    id: 'practical-growth',
    title: 'Practical Growth',
    description:
      'We prioritize realistic improvements to visibility, trust, enquiries and conversion over vanity work.',
    icon: 'trending-up',
  },
  {
    id: 'consistency',
    title: 'Consistency',
    description:
      'Brand, website and marketing are built to work together, not as isolated assets.',
    icon: 'layers',
  },
  {
    id: 'continuous-improvement',
    title: 'Continuous Improvement',
    description: 'We treat version one as a starting point, not a finished product.',
    icon: 'refresh-cw',
  },
  {
    id: 'honest-communication',
    title: 'Honest Communication',
    description:
      'We recommend only what you actually need, and say so plainly when a test doesn’t work.',
    icon: 'message-square',
  },
] as const;

export const ABOUT = {
  intro:
    'GrowSpot exists because most smaller businesses end up managing branding, websites, content and advertising as separate vendors — each optimizing for their own piece, none accountable for the outcome. We built GrowSpot to be the opposite: one team, one account owner, one measurable system.',
  /**
   * No founder names, headshots or biographies are published — none were
   * supplied, and none may be invented. Add a dedicated team block only once
   * verified bios exist.
   */
  team: 'A small, senior team spanning web development, brand and graphic design, video and product photography, and growth strategy — supported by AI-assisted research and production, with every output reviewed by an accountable person before it reaches you. You work directly with the people doing the work.',
  dataOwnership: {
    heading: 'How we work with your data',
    body: 'You keep ownership of your domains, website, ad accounts, analytics, creative files and lead data — always. Every technical change goes through access control, backups, testing and a rollback plan.',
  },
  ai: {
    heading: 'Technology & AI, honestly',
    body: 'We use AI to speed up research, structure audits and accelerate creative drafts — never as a replacement for human review. Every fact, design and campaign decision that reaches you has been checked by someone accountable for it.',
  },
} as const;

/**
 * Why GrowSpot — the differentiation comparison. Deliberately fair to the
 * alternatives; the credibility comes from not overclaiming.
 */
export type Alternative = {
  id: string;
  name: string;
  strength: string;
  limitation: string;
  isGrowSpot?: boolean;
};

export const ALTERNATIVES: readonly Alternative[] = [
  {
    id: 'freelancer',
    name: 'Individual freelancer',
    strength: 'Affordable and flexible',
    limitation: 'but capacity is fragile and continuity is a risk.',
  },
  {
    id: 'execution-agency',
    name: 'Execution-only agency',
    strength: 'Strong production volume',
    limitation: 'but little strategic diagnosis or ownership of conversion.',
  },
  {
    id: 'performance-agency',
    name: 'Performance agency',
    strength: 'Real media expertise',
    limitation: 'but can send paid traffic into a website that was never fixed.',
  },
  {
    id: 'branding-studio',
    name: 'Branding studio',
    strength: 'A strong identity and message',
    limitation: 'but often stops before acquisition and conversion.',
  },
  {
    id: 'large-agency',
    name: 'Large integrated agency',
    strength: 'Broad capability',
    limitation: 'but higher cost and less accessible for a smaller business.',
  },
  {
    id: 'growspot',
    name: 'GrowSpot',
    strength: 'One accountable team that diagnoses the full journey',
    limitation: 'then builds only what it actually needs, in the right order.',
    isGrowSpot: true,
  },
] as const;

export const DIFFERENTIATION_CLOSER =
  'We compete by being unusually clear, disciplined and measurable about how brand, website and marketing work together — not by claiming to be more creative than everyone else.';
