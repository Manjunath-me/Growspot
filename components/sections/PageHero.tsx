import Link from 'next/link';
import type { ReactNode } from 'react';

/** Shared navy page hero for every route except the home page. */
export function PageHero({
  kicker,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  kicker: string;
  title: string;
  intro?: string;
  /** Visible breadcrumb trail for nested routes. */
  breadcrumbs?: readonly { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative bg-navy pb-section pt-40 text-paper lg:pt-48">
      <div
        aria-hidden="true"
        className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-micro text-paper/55">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <Link
                    href={crumb.href}
                    className="transition-colors duration-300 hover:text-emerald-400"
                  >
                    {crumb.label}
                  </Link>
                  {i < breadcrumbs.length - 1 && (
                    <span aria-hidden="true" className="text-paper/30">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="kicker text-emerald-400">
          <span className="mr-3 inline-block h-px w-8 bg-emerald align-middle" aria-hidden="true" />
          {kicker}
        </p>

        <h1 className="mt-5 max-w-[20ch] text-h1">{title}</h1>

        {intro && <p className="mt-7 max-w-[64ch] text-body-lg text-paper/80">{intro}</p>}

        {children}
      </div>
    </section>
  );
}
