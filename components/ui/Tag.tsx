import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

/** Chip used for audience segments and small metadata labels. */
export function Tag({
  children,
  tone = 'paper',
  className,
}: {
  children: ReactNode;
  tone?: 'paper' | 'navy';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-4 py-2 text-[0.9rem] font-medium',
        tone === 'navy'
          ? 'border-paper/20 bg-paper/[0.06] text-paper'
          : 'border-navy/15 bg-navy/[0.03] text-navy',
        className,
      )}
    >
      {children}
    </span>
  );
}
