import type { Metadata } from 'next';

import { Audience } from '@/components/sections/Audience';
import { CtaBand } from '@/components/sections/CtaBand';
import { Differentiation } from '@/components/sections/Differentiation';
import { HeroSequence } from '@/components/sections/HeroSequence';
import { MethodSteps } from '@/components/sections/MethodSteps';
import { ServicesTiers } from '@/components/sections/ServicesTiers';
import { FINAL_CTA } from '@/content/home';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'GrowSpot — Digital Growth Agency in Bangalore',
  description:
    'GrowSpot finds where your online growth is leaking and builds one coordinated system across brand, website and marketing to generate qualified enquiries.',
  path: '/',
});

/**
 * Home — seven sections, capped by design:
 *   1 Hero            (Spot Node at rest)
 *   2 Growth Leak Map (the same object, scroll-morphed — shares §1's component)
 *   3 SPOT Method
 *   4 Services tiers
 *   5 Who GrowSpot works with
 *   6 Why GrowSpot
 *   7 Final CTA band
 */
export default function HomePage() {
  return (
    <>
      <HeroSequence />
      <MethodSteps />
      <ServicesTiers />
      <Audience />
      <Differentiation />
      <CtaBand
        heading={FINAL_CTA.heading}
        body={FINAL_CTA.body}
        ctaLabel={FINAL_CTA.cta.label}
        ctaHref={FINAL_CTA.cta.href}
      />
    </>
  );
}
