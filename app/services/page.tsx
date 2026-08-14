import type { Metadata } from 'next';

import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { ServicesTiers } from '@/components/sections/ServicesTiers';
import { StructuredData } from '@/components/ui/StructuredData';
import { PRIMARY_CTA } from '@/content/site';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Web Development, Branding, Ads & SEO — GrowSpot Services',
  description:
    'Website development, brand management, social media, Meta & Google Ads, SEO and product photography — activated by what your audit actually finds.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
        ])}
      />

      <PageHero
        kicker="What GrowSpot does"
        title="Services, activated by what your audit finds."
        intro="GrowSpot’s breadth is a delivery advantage, not the headline offer. We don’t put every client through every service — the audit determines the smallest set of changes that will materially improve trust, enquiries or conversion."
      />

      <ServicesTiers showHeading={false} showCta={false} />

      <section className="bg-paper pb-section">
        <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <p className="max-w-[62ch] border-l-2 border-emerald pl-6 text-body-lg text-navy/80">
            Every service above plugs into the same SPOT Method — nothing is delivered as an
            isolated deliverable.
          </p>
        </div>
      </section>

      <CtaBand
        heading="Not sure which of these you actually need?"
        body="Start with a Growth Leak Audit. We’ll tell you honestly whether GrowSpot is the right fit before recommending anything."
        ctaLabel={PRIMARY_CTA.label}
        ctaHref={PRIMARY_CTA.href}
      />
    </>
  );
}
