import type { Config } from 'tailwindcss';

/**
 * GrowSpot brand system.
 *
 * Navy and Emerald are the only two brand-carrying colours. Paper and Ink are
 * supporting roles only. No additional accent hues are permitted — every value
 * a component uses must come from this file, never an inline hex.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1C3D',
          // Shades derived from navy only — used for layered dark surfaces and
          // hairlines. Not new hues, just depth within the primary.
          900: '#050E1F',
          800: '#0A1C3D',
          700: '#122A54',
        },
        /**
         * Emerald steps exist for contrast, not decoration. The brand emerald
         * only reaches 4.08:1 on navy and 4.04:1 on paper, which fails WCAG AA
         * for normal-size text on both. So:
         *   DEFAULT  brand emerald — fills, rules, icons, focus rings (non-text,
         *            where the 3:1 threshold applies and is met)
         *   400      emerald TEXT on navy        (6.32:1)
         *   600      emerald TEXT on paper, and the CTA fill under paper text
         *            (5.01:1 both ways)
         *   700      CTA hover fill              (6.66:1 under paper text)
         */
        emerald: {
          DEFAULT: '#0B8F5A',
          400: '#12B573',
          600: '#0A7E4F',
          700: '#086A42',
        },
        paper: '#FCFEF0',
        ink: '#070908',
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Logo wordmark only — never page copy.
        brand: ['var(--font-brand)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid scale — clamp() so type never needs breakpoint overrides.
        h1: ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        h2: ['clamp(2rem, 4vw, 3.25rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        h3: ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        h4: ['clamp(1.15rem, 1.6vw, 1.4rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        body: ['1.05rem', { lineHeight: '1.7' }],
        'body-lg': ['clamp(1.1rem, 1.5vw, 1.3rem)', { lineHeight: '1.65' }],
        kicker: ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.14em' }],
        micro: ['0.8125rem', { lineHeight: '1.55' }],
      },
      maxWidth: {
        prose: '68ch',
        shell: '80rem',
      },
      spacing: {
        section: 'clamp(4.5rem, 9vw, 8.5rem)',
      },
      borderRadius: {
        // The mark is built from round-capped strokes; panels echo that softness
        // without becoming generic pill-shaped SaaS cards.
        panel: '1.25rem',
        node: '0.75rem',
      },
      backdropBlur: {
        glass: '18px',
      },
      transitionTimingFunction: {
        // Precise and deliberate — mechanical-but-organic, never bouncy.
        spot: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'drift-x': {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-80px,0,0)' },
        },
        'fade-rise': {
          '0%': { opacity: '0', transform: 'translate3d(0,14px,0)' },
          '100%': { opacity: '1', transform: 'translate3d(0,0,0)' },
        },
      },
      animation: {
        'drift-x': 'drift-x 28s linear infinite',
        'fade-rise': 'fade-rise 0.7s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
};

export default config;
