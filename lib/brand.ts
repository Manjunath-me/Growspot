/**
 * Literal brand colour values.
 *
 * Tailwind is the source of truth for anything rendered as DOM. These literals
 * exist only for consumers that cannot read a CSS class: three.js materials and
 * lights, and canvas/meta colour attributes. Keep them in sync with
 * tailwind.config.ts — they are the same four tokens, nothing more.
 */
export const BRAND = {
  navy: '#0A1C3D',
  navyDeep: '#050E1F',
  navyLift: '#122A54',
  emerald: '#0B8F5A',
  emeraldBright: '#12B573',
  paper: '#FCFEF0',
  ink: '#070908',
} as const;

export type BrandColor = keyof typeof BRAND;
