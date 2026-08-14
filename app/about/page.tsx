import {
  Layers,
  Lightbulb,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import type { Metadata } from 'next';

import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { ParallaxCard } from '@/components/ui/ParallaxCard';
import { Reveal } from '@/components/ui/Reveal';
import { Section, SectionHeading } from '@/components/ui/Section';
import { StructuredData } from '@/components/ui/StructuredData';
import { WILL_NOT_PROMISE } from '@/content/site';
import { ABOUT, VALUES } from '@/content/values';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

const icons = {
  lightbulb: Lightbulb,
  'shield-check': ShieldCheck,
  'trending-up': TrendingUp,
  layers: Layers,
  'refresh-cw': RefreshCw,
  'message-square': MessageSquare,
} as const;

export const metadata: Metadata = pageMetadata({
  title: 'About GrowSpot — Our Team, Values & Approach',
  description:
    'A small, senior team and one documented method — not a rotating cast of freelancers.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <StructuredData
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
        ])}
      />

      <PageHero
        kicker="About GrowSpot"
        title="A coordinated team, not a rotating cast of freelancers."
        intro={ABOUT.intro}
      />

      {/* The team. No invented names, headshots or biographies — none were supplied. */}
      <Section tone="paper" aria-labelledby="team-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading id="team-heading" as="h2" className="mt-0 text-h3">
              The team
            </SectionHeading>
          </div>
          <div className="lg:col-span-7">
            <p className="text-body-lg text-navy/80">{ABOUT.team}</p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="navy" ambient aria-labelledby="values-heading">
        <SectionHeading id="values-heading" as="h2" className="mt-0 max-w-[20ch]">
          Our values
        </SectionHeading>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value, i) => {
            const Icon = icons[value.icon];
            return (
              <li key={value.id}>
                <ParallaxCard intensity={(i % 3) * 0.35}>
                  <Reveal delay={(i % 3) * 0.07} className="h-full">
                    <div className="flex h-full flex-col rounded-panel border border-paper/15 bg-paper/[0.02] p-7">
                      <Icon
                        className="h-5 w-5 text-emerald-400"
                        aria-hidden="true"
                        strokeWidth={1.7}
                      />
                      <h3 className="mt-5 font-display text-h4">{value.title}</h3>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-paper/70">
                        {value.description}
                      </p>
                    </div>
                  </Reveal>
                </ParallaxCard>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Data ownership + AI honesty */}
      <Section tone="paper" aria-labelledby="how-we-work-heading">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <GlassPanel on="paper" className="h-full p-8 sm:p-10">
              <h2 id="how-we-work-heading" className="font-display text-h3">
                {ABOUT.dataOwnership.heading}
              </h2>
              <p className="mt-5 text-body text-navy/75">{ABOUT.dataOwnership.body}</p>
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassPanel on="paper" className="h-full p-8 sm:p-10">
              <h2 className="font-display text-h3">{ABOUT.ai.heading}</h2>
              <p className="mt-5 text-body text-navy/75">{ABOUT.ai.body}</p>
            </GlassPanel>
          </Reveal>
        </div>

        {/* Stated plainly, because it builds trust. */}
        <div className="mt-14 rounded-panel border border-navy/12 p-8 sm:p-10">
          <h2 className="font-display text-h3">What we won’t promise</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {WILL_NOT_PROMISE.map((item) => (
              <li key={item} className="flex gap-3 text-[0.98rem] leading-relaxed text-navy/75">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand
        heading="Work with us."
        body="Tell us where growth feels stuck. We’ll tell you honestly whether GrowSpot is the right fit before recommending anything."
        ctaLabel="Work with us"
        ctaHref="/contact"
      />
    </>
  );
}
