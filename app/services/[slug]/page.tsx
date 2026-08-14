import { ArrowRight, Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { Reveal } from '@/components/ui/Reveal';
import { StructuredData } from '@/components/ui/StructuredData';
import { SERVICES, SERVICE_CTA, getService } from '@/content/services';
import { PRIMARY_CTA } from '@/content/site';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

type Params = { slug: string };

/** Pre-renders all seven service routes at build time. */
export function generateStaticParams(): Params[] {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const service = getService(params.slug);
  if (!service) return {};

  return pageMetadata({
    title: service.meta.title,
    description: service.meta.description,
    path: `/services/${service.slug}/`,
  });
}

export default function ServiceDetailPage({ params }: { params: Params }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <StructuredData
        schema={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: service.name, path: `/services/${service.slug}/` },
          ]),
        ]}
      />

      <PageHero
        kicker={`${service.tier} tier`}
        title={service.name}
        intro={service.intro}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.shortName, href: `/services/${service.slug}` },
        ]}
      />

      <section className="bg-paper py-section">
        <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* What's included */}
            <div className="lg:col-span-7">
              <h2 className="text-h3">What’s included</h2>
              <ul className="mt-7 divide-y divide-navy/10 border-y border-navy/10">
                {service.included.map((item) => (
                  <li key={item} className="flex gap-4 py-4">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                      strokeWidth={2.4}
                    />
                    <span className="text-[1rem] leading-relaxed text-navy/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who it's for + method fit */}
            <div className="lg:col-span-5">
              <Reveal>
                <GlassPanel on="paper" className="p-7 sm:p-8">
                  <h2 className="font-display text-h4">Who this is for</h2>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-navy/75">
                    {service.whoFor}
                  </p>
                </GlassPanel>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-4 rounded-panel border border-navy/12 p-7 sm:p-8">
                  <h2 className="font-display text-h4">How it fits the SPOT Method</h2>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-navy/75">
                    {service.methodFit}
                  </p>
                  <Link
                    href="/method"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-emerald-600 transition-colors duration-300 hover:text-emerald-600"
                  >
                    Read the full method
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Other services */}
          <nav aria-labelledby="other-services" className="mt-20">
            <h2 id="other-services" className="font-display text-h4">
              Other services
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/services/${other.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-navy/15 bg-navy/[0.03] px-4 text-[0.9rem] font-medium text-navy transition-colors duration-300 hover:border-emerald hover:bg-emerald/[0.07] hover:text-emerald-600"
                  >
                    {other.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <CtaBand
        heading={SERVICE_CTA.text}
        body="We’ll diagnose where growth is actually leaking before recommending any of this — including telling you if you don’t need it yet."
        ctaLabel={PRIMARY_CTA.label}
        ctaHref={SERVICE_CTA.href}
      />
    </>
  );
}
