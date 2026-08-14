import { Repeat, Rocket, SearchCheck, Wrench } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { ParallaxCard } from '@/components/ui/ParallaxCard';
import { Reveal } from '@/components/ui/Reveal';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { METHOD_SECTION } from '@/content/home';
import { PHASES } from '@/content/method';

const icons = {
  'search-check': SearchCheck,
  wrench: Wrench,
  rocket: Rocket,
  repeat: Repeat,
} as const;

/** Home section 3 — the four SPOT phases as a stepped sequence. */
export function MethodSteps() {
  return (
    <Section tone="paper" aria-labelledby="method-heading">
      <div className="max-w-[52rem]">
        <Kicker>{METHOD_SECTION.kicker}</Kicker>
        <SectionHeading id="method-heading">{METHOD_SECTION.heading}</SectionHeading>
        <p className="mt-6 max-w-[62ch] text-body text-navy/75">{METHOD_SECTION.intro}</p>
      </div>

      <ol className="mt-14 grid gap-px overflow-hidden rounded-panel bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
        {PHASES.map((phase, i) => {
          const Icon = icons[phase.icon];
          return (
            <li key={phase.id} className="bg-paper">
              <ParallaxCard intensity={i % 2 === 0 ? 0.35 : 0.7}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col p-7 lg:p-8">
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-6 w-6 text-emerald-600"
                        aria-hidden="true"
                        strokeWidth={1.6}
                      />
                      <span className="font-display text-[0.8rem] font-semibold tabular-nums text-navy/35">
                        {phase.index}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-h4">{phase.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-navy/70">
                      {phase.description}
                    </p>
                  </div>
                </Reveal>
              </ParallaxCard>
            </li>
          );
        })}
      </ol>

      <div className="mt-10">
        <Button href={METHOD_SECTION.cta.href} variant="secondary" size="md">
          {METHOD_SECTION.cta.label}
        </Button>
      </div>
    </Section>
  );
}
