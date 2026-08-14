import { Mail, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';

import { PageHero } from '@/components/sections/PageHero';
import { SpotNodeStatic } from '@/components/3d/SpotNodeStatic';
import { GlassPanel } from '@/components/glass/GlassPanel';
import { ContactForm } from '@/components/ui/ContactForm';
import { StructuredData } from '@/components/ui/StructuredData';
import { CONTACT } from '@/content/site';
import { breadcrumbSchema, localBusinessSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Contact GrowSpot — Book a Growth Leak Audit',
  description:
    'Based in Bangalore, Karnataka. Call +91 6363583264 or email growspot.digital@gmail.com.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <StructuredData
        schema={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact/' },
          ]),
        ]}
      />

      <PageHero
        kicker="Get in touch"
        title="Start with a Growth Leak Audit."
        intro="Tell us about your business and where growth feels stuck. We’ll follow up honestly — including telling you if GrowSpot isn’t the right fit yet."
      />

      <section className="bg-paper py-section">
        <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              <h2 className="sr-only">Enquiry form</h2>
              <ContactForm />
            </div>

            {/* Direct contact */}
            <div className="lg:col-span-5">
              <GlassPanel on="paper" className="p-7 sm:p-9">
                <h2 className="font-display text-h3">Reach us directly</h2>

                <ul className="mt-7 space-y-1">
                  <li>
                    <a
                      href={`tel:${CONTACT.phoneHref}`}
                      className="group flex min-h-11 items-center gap-3.5 text-[1rem] text-navy transition-colors duration-300 hover:text-emerald-600"
                    >
                      <Phone
                        className="h-[1.1rem] w-[1.1rem] shrink-0 text-emerald-600"
                        aria-hidden="true"
                        strokeWidth={1.8}
                      />
                      {CONTACT.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="group flex min-h-11 items-center gap-3.5 break-all text-[1rem] text-navy transition-colors duration-300 hover:text-emerald-600"
                    >
                      <Mail
                        className="h-[1.1rem] w-[1.1rem] shrink-0 text-emerald-600"
                        aria-hidden="true"
                        strokeWidth={1.8}
                      />
                      {CONTACT.email}
                    </a>
                  </li>
                  <li className="flex min-h-11 items-center gap-3.5 text-[1rem] text-navy/80">
                    <MapPin
                      className="h-[1.1rem] w-[1.1rem] shrink-0 text-emerald-600"
                      aria-hidden="true"
                      strokeWidth={1.8}
                    />
                    {CONTACT.addressLabelFull}
                  </li>
                </ul>

                <p className="mt-7 border-t border-navy/12 pt-6 text-[0.95rem] leading-relaxed text-navy/70">
                  We respond to every enquiry personally — no auto-replies pretending to be a
                  person.
                </p>
              </GlassPanel>

              {/*
                Styled location indicator rather than a live map embed: a Google
                Maps iframe would add a third-party script and an external API
                dependency to an otherwise self-contained static site.
              */}
              <div className="relative mt-4 overflow-hidden rounded-panel border border-navy/12 bg-navy p-7 text-paper sm:p-9">
                <div
                  aria-hidden="true"
                  className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-6 w-40 opacity-[0.12]"
                >
                  <SpotNodeStatic variant="mark" />
                </div>

                <div className="relative">
                  <p className="kicker text-emerald-400">Based in</p>
                  <p className="mt-4 font-display text-h3">Bangalore</p>
                  <p className="mt-1 text-[0.98rem] text-paper/70">Karnataka, India</p>
                  <p className="mt-5 max-w-[30ch] text-[0.95rem] leading-relaxed text-paper/65">
                    Delivering across India, and comfortable working remotely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
