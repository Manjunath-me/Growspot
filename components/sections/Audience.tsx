import { GlassPanel } from '@/components/glass/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { AUDIENCE_SECTION } from '@/content/home';
import { AUDIENCE_SEGMENTS, QUALIFICATION_NOTE } from '@/content/site';

/** Home section 5 — who GrowSpot works with, plus the honest qualification note. */
export function Audience() {
  return (
    <Section tone="paper" aria-labelledby="audience-heading">
      <div className="max-w-[54rem]">
        <Kicker>{AUDIENCE_SECTION.kicker}</Kicker>
        <SectionHeading id="audience-heading" className="max-w-[24ch]">
          {AUDIENCE_SECTION.heading}
        </SectionHeading>
      </div>

      <Reveal>
        <ul className="mt-11 flex flex-wrap gap-3">
          {AUDIENCE_SEGMENTS.map((segment) => (
            <li
              key={segment.value}
              className="inline-flex min-h-11 items-center rounded-full border border-navy/15 bg-navy/[0.03] px-5 text-[0.95rem] font-medium text-navy"
            >
              {segment.label}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1}>
        {/* Trust panel — one of the few places glass is used on paper. */}
        <GlassPanel on="paper" className="mt-10 max-w-[58rem] p-7 sm:p-9">
          <p className="text-body text-navy/80">{QUALIFICATION_NOTE}</p>
        </GlassPanel>
      </Reveal>

      <div className="mt-10">
        <Button href={AUDIENCE_SECTION.cta.href} variant="primary" size="md">
          {AUDIENCE_SECTION.cta.label}
        </Button>
      </div>
    </Section>
  );
}
