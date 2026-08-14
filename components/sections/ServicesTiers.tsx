import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { ParallaxCard } from '@/components/ui/ParallaxCard';
import { Reveal } from '@/components/ui/Reveal';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { SERVICES_SECTION } from '@/content/home';
import { TIERS } from '@/content/services';

/**
 * The four capability tiers.
 *
 * Shared by the home page and the services hub. Items with a `slug` link to
 * their dedicated page; the rest are capabilities delivered inside an
 * engagement and deliberately have no thin standalone page.
 */
export function ServicesTiers({
  showHeading = true,
  showCta = true,
}: {
  showHeading?: boolean;
  showCta?: boolean;
}) {
  return (
    <Section tone="paper" ambient aria-labelledby={showHeading ? 'services-heading' : undefined}>
      {showHeading && (
        <div className="max-w-[54rem]">
          <Kicker>{SERVICES_SECTION.kicker}</Kicker>
          <SectionHeading id="services-heading" className="max-w-[26ch]">
            {SERVICES_SECTION.heading}
          </SectionHeading>
        </div>
      )}

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {TIERS.map((tier, i) => (
          <ParallaxCard key={tier.id} intensity={i % 2 === 0 ? 0.3 : 0.75}>
            <Reveal delay={i * 0.07} className="h-full">
              <div className="flex h-full flex-col rounded-panel border border-navy/12 bg-paper p-7 lg:p-9">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-h3">{tier.name}</h3>
                  <span
                    className="h-px flex-1 bg-navy/12"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-3 max-w-[44ch] text-[0.95rem] leading-relaxed text-navy/70">
                  {tier.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {tier.items.map((item) =>
                    item.slug ? (
                      <li key={item.label}>
                        <Link
                          href={`/services/${item.slug}`}
                          className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-navy/15 bg-navy/[0.03] px-4 text-[0.9rem] font-medium text-navy transition-colors duration-300 hover:border-emerald hover:bg-emerald/[0.07] hover:text-emerald-600"
                        >
                          {item.label}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 opacity-50 transition-opacity duration-300 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ) : (
                      <li
                        key={item.label}
                        className="inline-flex min-h-11 items-center rounded-full border border-dashed border-navy/15 px-4 text-[0.9rem] text-navy/65"
                      >
                        {item.label}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </Reveal>
          </ParallaxCard>
        ))}
      </div>

      {showCta && (
        <div className="mt-10">
          <Button href={SERVICES_SECTION.cta.href} variant="secondary" size="md">
            {SERVICES_SECTION.cta.label}
          </Button>
        </div>
      )}
    </Section>
  );
}
