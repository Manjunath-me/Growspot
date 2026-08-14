import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

import { Logo } from '@/components/ui/Logo';
import { SERVICES } from '@/content/services';
import {
  CONTACT,
  FOOTER_COMPANY_LINKS,
  LEGAL_LINKS,
  PRIMARY_CTA,
  SITE,
  SOCIAL_LINKS,
} from '@/content/site';

const socialIcons = { linkedin: Linkedin, instagram: Instagram } as const;

/**
 * Site footer. Solid navy with hairline dividers — deliberately not glass,
 * which is reserved as an accent for the hero, nav, feature-switcher and CTA
 * band.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-navy text-paper">
      <div
        aria-hidden="true"
        className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto w-full max-w-shell px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label={`${SITE.name} — home`}>
              <Logo tone="onNavy" size={2.25} />
            </Link>
            <p className="mt-5 max-w-[38ch] text-[0.98rem] leading-relaxed text-paper/70">
              {SITE.tagline}
            </p>

            <ul className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    {/* TODO: replace the '#' placeholder once the real handle is supplied. */}
                    <a
                      href={social.href}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 text-paper/75 transition-colors duration-300 hover:border-paper/45 hover:text-paper"
                      aria-label={`${SITE.name} on ${social.label}`}
                    >
                      <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2 — services */}
          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="font-display text-[0.95rem] font-semibold">
              Services
            </h2>
            <ul className="mt-5 space-y-1">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[2.2rem] items-center text-[0.95rem] text-paper/70 transition-colors duration-300 hover:text-emerald-400"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3 — company */}
          <nav aria-labelledby="footer-company" className="lg:col-span-2">
            <h2 id="footer-company" className="font-display text-[0.95rem] font-semibold">
              Company
            </h2>
            <ul className="mt-5 space-y-1">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[2.2rem] items-center text-[0.95rem] text-paper/70 transition-colors duration-300 hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4 — contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-[0.95rem] font-semibold">Contact</h2>
            <ul className="mt-5 space-y-2 text-[0.95rem] text-paper/70">
              <li>
                <a
                  href={`tel:${CONTACT.phoneHref}`}
                  className="inline-flex min-h-[2.2rem] items-center gap-2.5 transition-colors duration-300 hover:text-emerald-400"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-[2.2rem] items-center gap-2.5 break-all transition-colors duration-300 hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT.addressLabelFull}</span>
              </li>
            </ul>

            <Link
              href={PRIMARY_CTA.href}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 font-display text-[0.95rem] font-semibold text-paper transition-colors duration-300 hover:bg-emerald-700"
            >
              {PRIMARY_CTA.label}
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hairline-t-navy mt-14 flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-micro text-paper/55">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-5">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-micro text-paper/55 transition-colors duration-300 hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
