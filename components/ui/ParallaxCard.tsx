'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

import { usePrefersReducedMotion } from '@/lib/hooks';

/**
 * Translates its child at a slightly different vertical speed on scroll.
 *
 * Offsets are capped at 20px so cards read as having depth without ever feeling
 * like scroll-jacking. Disabled entirely under reduced motion.
 */
export function ParallaxCard({
  children,
  /** 0 = no movement, 1 = the full 20px range. */
  intensity = 0.5,
  className,
}: {
  children: ReactNode;
  intensity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const range = 20 * Math.max(0, Math.min(1, intensity));
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  if (reducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
