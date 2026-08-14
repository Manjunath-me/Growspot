'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef, type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { usePointerFine, usePrefersReducedMotion } from '@/lib/hooks';

/** Hoisted so the motion component identity is stable across renders. */
const MotionLink = motion.create(Link);

type Variant = 'primary' | 'secondary' | 'ghost' | 'onNavy';
type Size = 'md' | 'lg';

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: Variant;
  size?: Size;
  className?: string;
  disabled?: boolean;
  /** Disables the magnetic nudge for buttons inside dense rows. */
  magnetic?: boolean;
  'aria-label'?: string;
};

const base =
  'group relative inline-flex items-center justify-center gap-2 font-display font-semibold ' +
  'transition-colors duration-300 ease-spot disabled:pointer-events-none disabled:opacity-50 ' +
  'rounded-full whitespace-nowrap';

const sizes: Record<Size, string> = {
  // min-h-11 keeps every control at or above the 44px touch-target minimum.
  md: 'min-h-11 px-5 py-2.5 text-[0.95rem]',
  lg: 'min-h-[3.25rem] px-7 py-3.5 text-[1.02rem]',
};

const variants: Record<Variant, string> = {
  primary: 'bg-emerald-600 text-paper hover:bg-emerald-700',
  secondary:
    'border border-navy/20 bg-transparent text-navy hover:border-navy/45 hover:bg-navy/[0.04]',
  ghost: 'text-navy hover:text-emerald-600',
  onNavy: 'border border-paper/25 bg-transparent text-paper hover:border-paper/55 hover:bg-paper/10',
};

/**
 * Primary interactive control.
 *
 * On fine pointers the button nudges toward the cursor within a small radius —
 * a subtle affordance, capped at 6px so it never becomes a toy. Disabled
 * entirely for coarse pointers and reduced-motion users.
 */
export function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  magnetic = true,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();
  const enableMagnet = magnetic && pointerFine && !reducedMotion;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(my, { stiffness: 260, damping: 22, mass: 0.4 });
  const x = useTransform(springX, (v) => (enableMagnet ? v : 0));
  const y = useTransform(springY, (v) => (enableMagnet ? v : 0));

  const handleMove = (e: React.MouseEvent) => {
    if (!enableMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const cap = 6;
    mx.set(Math.max(-cap, Math.min(cap, dx * 0.22)));
    my.set(Math.max(-cap, Math.min(cap, dy * 0.22)));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    const external =
      href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');

    if (external) {
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          style={{ x, y }}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          aria-label={ariaLabel}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <MotionLink
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        style={{ x, y }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={ariaLabel}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
