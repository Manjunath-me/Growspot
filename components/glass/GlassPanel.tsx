import type { ElementType, ReactNode } from 'react';

import { cn } from '@/lib/cn';

type GlassPanelProps = {
  children: ReactNode;
  /** Which background the panel sits on — picks the correct token pair. */
  on?: 'navy' | 'paper';
  className?: string;
  as?: ElementType;
  /** Applies the notch-corner treatment derived from the bracket mark. */
  notch?: boolean;
  id?: string;
};

/**
 * Glass surface using the locked brand tokens.
 *
 * Glass is an accent, not the site's texture. It belongs on the hero copy
 * panel, the scrolled nav, the Method feature-switcher, the trust panel and the
 * final CTA band — not on service cards, the footer, or general content.
 */
export function GlassPanel({
  children,
  on = 'navy',
  className,
  as: Tag = 'div',
  notch = false,
  id,
}: GlassPanelProps) {
  return (
    <Tag
      id={id}
      className={cn(
        on === 'navy' ? 'glass-on-navy' : 'glass-on-paper',
        notch ? 'notch-corner' : 'rounded-panel',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
