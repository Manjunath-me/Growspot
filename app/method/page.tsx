import type { Metadata } from 'next';
import { Check } from 'lucide-react';

import { CtaBand } from '@/components/sections/CtaBand';
import { PinnedPhases } from '@/components/sections/PinnedPhases';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Reveal } from '@/components/ui/Reveal';
import { Kicker, Section, SectionHeading } from '@/components/ui/Section';
import { StructuredData } from '@/components/ui/StructuredData';
import { LEAKS } from '@/content/leaks';
import { AUDIT, DELIVERY, METHOD_INTRO, NINETY_DAY, REPORTING } from '@/content/method';
import { PRIMARY_CTA } from '@/content/site';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'The SPOT Method — How GrowSpot Diagnoses & Fixes Growth',
  description:
    'A Growth Leak Audit and a documented 4-phase system: Diagnose, Repair, Activate, Improve. See exactly how GrowSpot works before you commit.',
  path: '/method/',
});

export default function MethodPage() {
  return (
    <>
      <StructuredData
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'The SPOT Method', path: '/method/' },
        ])}
      />

      {/* Page hero */}
      <section className="relative bg-navy pb-section pt-40 text-paper lg:pt-48">
        <div
          aria-hidden="true"
          className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <p className="kicker text-emerald-400">
            <span className="mr-3 inline-block h-px w-8 bg-emerald align-middle" aria-hidden="true" />
            How GrowSpot works
          </p>
          <h1 className="mt-5 max-w-[16ch] text-h1">The SPOT Method</h1>
          <p className="mt-7 max-w-[62ch] text-body-lg text-paper/80">{METHOD_INTRO}</p>
        </div>
      </section>

      {/* The Growth Leak Audit */}
      <Section tone="paper" aria-labelledby="audit-heading">
        <div className="max-w-[54rem]">
          <Kicker>{AUDIT.role}</Kicker>
          <SectionHeading id="audit-heading" className="max-w-[20ch]">
            {AUDIT.name}
          </SectionHeading>
          <p className="mt-6 max-w-[62ch] text-body text-navy/75">{AUDIT.premise}</p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="font-display text-h4">The six lenses</h3>
            <ol className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
              {LEAKS.map((leak, i) => (
                <li key={leak.id} className="flex gap-5 py-5">
                  <span className="font-display text-[0.8rem] font-semibold tabular-nums text-emerald-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="font-display text-[1.05rem] font-semibold">{leak.title}</h4>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-navy/70">
                      {leak.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <GlassPanel on="paper" className="p-7 sm:p-9">
                <h3 className="font-display text-h4">What you receive</h3>
                <ul className="mt-6 space-y-3.5">
                  {AUDIT.deliverables.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                        strokeWidth={2.4}
                      />
                      <span className="text-navy/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* The 90-Day Enquiry Growth System — pinned feature-switcher */}
      <section
        aria-labelledby="ninety-heading"
        className="relative bg-navy py-section text-paper"
      >
        <div
          aria-hidden="true"
          className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <div className="max-w-[54rem]">
            <p className="kicker text-emerald-400">
              <span
                className="mr-3 inline-block h-px w-8 bg-emerald align-middle"
                aria-hidden="true"
              />
              {NINETY_DAY.role}
            </p>
            <h2 id="ninety-heading" className="mt-5 max-w-[20ch] text-h2">
              {NINETY_DAY.name}
            </h2>
          </div>

          <PinnedPhases />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {NINETY_DAY.measures.map((measure) => (
              <li
                key={measure}
                className="flex gap-3 rounded-node border border-paper/12 bg-paper/[0.03] p-5 text-[0.95rem] leading-relaxed text-paper/80"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                  strokeWidth={2.4}
                />
                {measure}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reporting + delivery */}
      <Section tone="paper" aria-labelledby="reporting-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="reporting-heading" className="text-h3">
              {REPORTING.heading}
            </h2>
            <p className="mt-5 max-w-[54ch] text-body text-navy/75">{REPORTING.body}</p>
          </div>

          <div>
            <h2 className="text-h3">{DELIVERY.heading}</h2>
            <ul className="mt-5 space-y-3">
              {DELIVERY.principles.map((principle) => (
                <li key={principle} className="flex gap-3 text-[0.98rem] leading-relaxed">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald"
                    aria-hidden="true"
                  />
                  <span className="text-navy/75">{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-display text-h4">How an engagement flows</h3>
          <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3">
            {DELIVERY.flow.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="inline-flex min-h-9 items-center rounded-full border border-navy/15 bg-navy/[0.03] px-3.5 text-[0.85rem] font-medium text-navy/80">
                  {step}
                </span>
                {i < DELIVERY.flow.length - 1 && (
                  <span className="text-emerald-600" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand
        heading="Start with a Growth Leak Audit, not a guess."
        body="Book a short call. We’ll tell you honestly whether GrowSpot is the right fit before recommending anything."
        ctaLabel={PRIMARY_CTA.label}
        ctaHref={PRIMARY_CTA.href}
      />
    </>
  );
}
