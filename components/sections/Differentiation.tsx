import { Check } from 'lucide-react';

import { ParallaxCard } from '@/components/ui/ParallaxCard';
import { Reveal } from '@/components/ui/Reveal';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { DIFFERENTIATION_SECTION } from '@/content/home';
import { ALTERNATIVES, DIFFERENTIATION_CLOSER } from '@/content/values';
import { cn } from '@/lib/cn';

/**
 * Home section 6 — an honest comparison against the real alternatives.
 *
 * Each alternative keeps its genuine strength; the differentiation comes from
 * the gap, not from disparaging anyone. This and the audit are the site's real
 * credibility assets, since there are no testimonials or case studies yet.
 */
export function Differentiation() {
  return (
    <Section tone="navy" ambient aria-labelledby="differentiation-heading">
      <div className="max-w-[54rem]">
        <Kicker tone="navy">{DIFFERENTIATION_SECTION.kicker}</Kicker>
        <SectionHeading id="differentiation-heading" className="max-w-[26ch]">
          {DIFFERENTIATION_SECTION.heading}
        </SectionHeading>
      </div>

      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ALTERNATIVES.map((alt, i) => (
          <li key={alt.id} className={cn(alt.isGrowSpot && 'md:col-span-2 lg:col-span-1')}>
            <ParallaxCard intensity={(i % 3) * 0.35}>
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <div
                  className={cn(
                    'flex h-full flex-col rounded-panel border p-6 lg:p-7',
                    alt.isGrowSpot
                      ? 'border-emerald bg-emerald/[0.08]'
                      : 'border-paper/15 bg-paper/[0.02]',
                  )}
                >
                  <h3
                    className={cn(
                      'flex items-center gap-2 font-display text-h4',
                      alt.isGrowSpot ? 'text-emerald-400' : 'text-paper',
                    )}
                  >
                    {alt.isGrowSpot && (
                      <Check className="h-5 w-5 shrink-0" aria-hidden="true" strokeWidth={2.4} />
                    )}
                    {alt.name}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-paper/75">
                    <span className={alt.isGrowSpot ? 'text-paper' : 'text-paper/90'}>
                      {alt.strength}
                    </span>{' '}
                    {alt.limitation}
                  </p>
                </div>
              </Reveal>
            </ParallaxCard>
          </li>
        ))}
      </ul>

      <Reveal delay={0.1}>
        <p className="mt-12 max-w-[64ch] text-body-lg text-paper/80">{DIFFERENTIATION_CLOSER}</p>
      </Reveal>
    </Section>
  );
}
