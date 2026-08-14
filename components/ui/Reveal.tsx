'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

import { usePrefersReducedMotion } from '@/lib/hooks';

type RevealProps = {
  children: ReactNode;
  /** Stagger offset in seconds. */
  delay?: number;
  className?: string;
  /** Vertical travel in px. Kept small — texture, not spectacle. */
  distance?: number;
};

/**
 * Opacity + short-travel reveal on scroll into view.
 *
 * Under reduced motion the element renders in its final state immediately, so
 * nothing depends on an animation completing to become visible.
 */
export function Reveal({ children, delay = 0, className, distance = 14 }: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
