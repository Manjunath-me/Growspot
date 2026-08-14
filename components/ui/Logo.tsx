import { BRAND } from '@/lib/brand';
import { cn } from '@/lib/cn';

/**
 * The GrowSpot logo.
 *
 * Rendered as inline SVG plus live Poppins Bold text rather than a raster,
 * because the supplied lockup is exactly that: the measured mark geometry (see
 * public/brand/icon-mark.svg) beside the wordmark set in Poppins Bold. Drawing
 * it means it stays crisp at every size and can switch between the light and
 * reversed lockups without shipping two bitmaps.
 *
 * Proportions are taken from the supplied horizontal lockup: the wordmark's
 * font-size is ~0.63x the mark's height, separated by ~0.27x, vertically
 * centred. Nothing here recolours, skews, rotates or adds effects to the mark —
 * only the documented navy/reversed treatments are available.
 */

type Tone = 'onPaper' | 'onNavy';

/** Just the symbol. */
export function IconMark({
  tone = 'onPaper',
  className,
  style,
  title,
}: {
  tone?: Tone;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 2999 3019"
      className={className}
      style={style}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <g fill="none" strokeWidth={280} strokeLinecap="butt" strokeLinejoin="round">
        <path
          d="M 1063,1008 L 140,1008 L 140,2879 L 1816,2879 L 1816,2025"
          stroke={tone === 'onNavy' ? BRAND.paper : BRAND.navy}
        />
        <path
          d="M 1382,696 L 1382,140 L 2859,140 L 2859,1783 L 2112,1783"
          stroke={BRAND.emerald}
        />
      </g>
    </svg>
  );
}

/** Horizontal lockup: symbol + wordmark. */
export function Logo({
  tone = 'onPaper',
  /** Mark height in rem. Everything else scales from it. */
  size = 2.25,
  className,
}: {
  tone?: Tone;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn('inline-flex items-center', className)}
      style={{ gap: `${size * 0.27}rem` }}
    >
      {/* The mark is very slightly taller than wide; its height drives the
          whole lockup, and width follows from the viewBox aspect ratio. */}
      <IconMark tone={tone} className="w-auto shrink-0" style={{ height: `${size}rem` }} />
      <span
        className={cn(
          'font-brand font-bold leading-none tracking-[-0.01em]',
          tone === 'onNavy' ? 'text-paper' : 'text-navy',
        )}
        style={{ fontSize: `${size * 0.63}rem` }}
      >
        GrowSpot
      </span>
    </span>
  );
}
