/**
 * The SPOT Method — the four phases every engagement runs through, plus the
 * Growth Leak Audit and the 90-Day Enquiry Growth System.
 */

export type Phase = {
  id: string;
  /** Ordinal shown in the UI, e.g. "01". */
  index: string;
  title: string;
  description: string;
  /** lucide-react icon name, resolved by the consuming component. */
  icon: 'search-check' | 'wrench' | 'rocket' | 'repeat';
};

export const PHASES: readonly Phase[] = [
  {
    id: 'diagnose',
    index: '01',
    title: 'Diagnose',
    description:
      'A Growth Leak Audit across positioning, brand trust, website, visibility, enquiry capture and follow-up, benchmarked against your competitors.',
    icon: 'search-check',
  },
  {
    id: 'repair',
    index: '02',
    title: 'Repair',
    description:
      'Fix the highest-priority leaks first — positioning, website, brand presentation, lead capture and tracking — before spending on traffic.',
    icon: 'wrench',
  },
  {
    id: 'activate',
    index: '03',
    title: 'Activate',
    description:
      'Launch the acquisition channel that actually fits your business — content, search, social, outreach or paid media — only once the foundation can convert what it receives.',
    icon: 'rocket',
  },
  {
    id: 'improve',
    index: '04',
    title: 'Improve',
    description:
      'Review qualified enquiries and conversion points, then run the next controlled experiment. Version one is never treated as final.',
    icon: 'repeat',
  },
] as const;

export const METHOD_INTRO =
  'GrowSpot doesn’t sell disconnected deliverables. Every engagement — audit, project or retainer — runs through the same method, so you always know what’s being diagnosed, what’s being built, and how it will be measured.';

export const AUDIT = {
  name: 'The Growth Leak Audit',
  role: 'Entry product',
  premise:
    'The audit exists to stop us from prescribing a website redesign, a content calendar or an ad campaign before we know what’s actually broken.',
  deliverables: [
    'A visual Growth Leak Map',
    'A prioritized action list by impact, effort and risk',
    'Recommended 30-, 60- and 90-day actions',
    'A baseline and a measurement plan',
    'A clear recommendation: repair, test, delay, or reject',
  ],
} as const;

export const NINETY_DAY = {
  name: 'The 90-Day Enquiry Growth System',
  role: 'Flagship engagement',
  measurePreamble:
    'Success isn’t measured by how much was produced. It’s measured against:',
  measures: [
    'A clearly defined offer and target customer',
    'A working and trackable enquiry destination',
    'Consistent brand and messaging across priority touchpoints',
    'At least one validated acquisition channel — or a clear rejection of one that doesn’t work',
    'A documented lead-handling process',
    'A verified before/after scorecard',
  ],
} as const;

export const REPORTING = {
  heading: 'How we report progress',
  body: 'We track the movement of your actual customer journey — attention, trust, enquiries, qualified opportunities, and conversion — not agency activity like post counts or reach. Cost per qualified enquiry matters more to us than cost per click.',
} as const;

export const DELIVERY = {
  heading: 'How delivery works',
  principles: [
    'One account owner.',
    'One shared project workspace for the brief, scope, assets and decisions.',
    'Stage gates — no design before strategy, no ads before the foundation is ready, no launch without QA.',
    'Clear approvals and response times.',
    'A weekly review of risk, blockers and next steps.',
  ],
  flow: [
    'Discovery',
    'Audit',
    'Scope',
    'Onboarding',
    'Strategy',
    'Production',
    'Internal QA',
    'Client Review',
    'Launch',
    'Measurement',
    'Handover',
    'Retainer Decision',
  ],
} as const;
