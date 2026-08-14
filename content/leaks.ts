/**
 * The six lenses of the Growth Leak Audit.
 *
 * These double as the six nodes the hero object morphs into on scroll, and as
 * the audit lens list on /method. One definition, both uses.
 */

export type Leak = {
  id: string;
  /** Audit lens name. */
  title: string;
  /** The corresponding stage of the real customer-growth journey. */
  stage: string;
  description: string;
};

export const LEAKS: readonly Leak[] = [
  {
    id: 'positioning',
    title: 'Positioning',
    stage: 'Attention',
    description:
      "Customers can't quickly tell what you do, who it's for, or why you're credible.",
  },
  {
    id: 'brand-trust',
    title: 'Brand Trust',
    stage: 'Trust',
    description:
      'Visuals and messaging shift across your website, social media and sales conversations, so nothing feels consistent.',
  },
  {
    id: 'website',
    title: 'Website',
    stage: 'Enquiry',
    description:
      'A slow or unclear site with weak calls to action loses visitors before they ever enquire.',
  },
  {
    id: 'visibility',
    title: 'Visibility',
    stage: 'Qualification',
    description:
      "Search presence, social credibility and content don't line up with what your customers are actually looking for.",
  },
  {
    id: 'enquiry-capture',
    title: 'Enquiry Capture',
    stage: 'Conversion',
    description:
      "Calls, forms and WhatsApp messages come in but aren't tracked, qualified or owned by anyone.",
  },
  {
    id: 'follow-up',
    title: 'Follow-up',
    stage: 'Retention',
    description:
      'Slow or inconsistent response times quietly cost you deals that marketing already won.',
  },
] as const;

/** The customer-growth journey the six nodes map to, in order. */
export const JOURNEY_STAGES = [
  'Attention',
  'Trust',
  'Enquiry',
  'Qualification',
  'Conversion',
  'Retention',
] as const;
