import type { ElementType, ReactNode } from 'react';

import { cn } from '@/lib/cn';

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Inner width. `shell` is the default 80rem content column. */
  width?: 'shell' | 'prose' | 'full';
  tone?: 'paper' | 'navy';
  as?: ElementType;
  /** Adds the ambient bracket texture behind the content. */
  ambient?: boolean;
  'aria-labelledby'?: string;
};

const tones = {
  paper: 'bg-paper text-navy',
  navy: 'bg-navy text-paper',
} as const;

const widths = {
  shell: 'mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12',
  prose: 'mx-auto w-full max-w-prose px-5 sm:px-8',
  full: 'w-full',
} as const;

/** Standard vertical rhythm and content column for every page section. */
export function Section({
  children,
  id,
  className,
  width = 'shell',
  tone = 'paper',
  as: Tag = 'section',
  ambient = false,
  'aria-labelledby': labelledBy,
}: SectionProps) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative py-section', tones[tone], className)}
    >
      {ambient && (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0',
            tone === 'navy' ? 'ambient-brackets-on-navy' : 'ambient-brackets',
          )}
        />
      )}
      <div className={cn('relative', widths[width])}>{children}</div>
    </Tag>
  );
}

/**
 * Small uppercase label that opens a section.
 *
 * `tone` selects the contrast-safe emerald step for the background it sits on —
 * brand emerald itself fails AA for text at this size on both navy and paper.
 * The rule beside it is non-text, so it keeps the brand value.
 */
export function Kicker({
  children,
  tone = 'paper',
  className,
}: {
  children: ReactNode;
  tone?: 'paper' | 'navy';
  className?: string;
}) {
  return (
    <p className={cn('kicker', tone === 'navy' ? 'text-emerald-400' : 'text-emerald-600', className)}>
      <span className="mr-3 inline-block h-px w-8 bg-emerald align-middle" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Section heading paired with a Kicker. */
export function SectionHeading({
  children,
  id,
  className,
  as: Tag = 'h2',
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag id={id} className={cn('mt-5 max-w-[22ch] text-h2', className)}>
      {children}
    </Tag>
  );
}
