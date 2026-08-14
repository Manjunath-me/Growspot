'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { IconMark, Logo } from '@/components/ui/Logo';
import { NAV, PRIMARY_CTA, SITE } from '@/content/site';
import { cn } from '@/lib/cn';

/**
 * Site header.
 *
 * Hard constraint: there is no hamburger, kebab or off-canvas menu at any
 * breakpoint. Below lg the header becomes two tiers — a compact logo + CTA row,
 * and a horizontally scrollable pill row carrying all five nav labels. Every
 * link stays visible and tappable without opening anything.
 *
 * The header sits on navy in both states (transparent over the navy hero, then
 * a solid navy glass panel once scrolled), so the reversed lockup is correct
 * throughout and never has to swap mid-scroll.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-spot',
        scrolled
          ? 'border-b border-[color:var(--glass-border)] bg-navy/85 backdrop-blur-glass'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to main content
      </a>

      {/* Tier 1 — logo + CTA. Always visible at every breakpoint. */}
      <div className="mx-auto flex w-full max-w-shell items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12 lg:py-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${SITE.name} — home`}
        >
          {/* Icon-only mark below lg; full lockup from lg up. */}
          <IconMark tone="onNavy" className="h-8 w-auto lg:hidden" />
          <Logo tone="onNavy" size={2} className="hidden lg:inline-flex" />
        </Link>

        {/* Desktop nav — horizontal, centred/right. */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'relative flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-medium transition-colors duration-300',
                    isActive(item.href)
                      ? 'text-emerald-400'
                      : 'text-paper/80 hover:text-paper',
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-1.5 h-px bg-emerald"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={PRIMARY_CTA.href}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-center font-display text-[0.82rem] font-semibold leading-tight text-paper transition-colors duration-300 hover:bg-emerald-700 sm:text-[0.9rem] lg:px-6 lg:text-[0.95rem]"
        >
          <span className="lg:hidden">Growth Leak Audit</span>
          <span className="hidden lg:inline">{PRIMARY_CTA.label}</span>
        </Link>
      </div>

      {/* Tier 2 — full nav as a scrollable pill row. Below lg only. */}
      <nav
        aria-label="Primary"
        className={cn(
          'border-t transition-colors duration-500 lg:hidden',
          scrolled ? 'border-[color:var(--glass-border)]' : 'border-paper/10',
        )}
      >
        <ul className="no-scrollbar flex snap-x snap-mandatory items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-7">
          {NAV.map((item) => (
            <li key={item.href} className="snap-start">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'relative flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-[0.9rem] font-medium transition-colors duration-300',
                  isActive(item.href) ? 'text-emerald-400' : 'text-paper/75',
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1 h-px bg-emerald"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
