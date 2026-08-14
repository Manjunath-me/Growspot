'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

import { GlassPanel } from '@/components/glass/GlassPanel';
import { Button } from '@/components/ui/Button';
import { HERO, LEAK_SECTION } from '@/content/home';
import { LEAKS } from '@/content/leaks';
import { cn } from '@/lib/cn';
import { usePrefersReducedMotion } from '@/lib/hooks';

import { SpotNodeStatic } from '../3d/SpotNodeStatic';

// The WebGL layer is decorative and must never be the LCP element, so it is
// loaded client-side only, behind a static poster.
const SpotNodeCanvas = dynamic(
  () => import('../3d/SpotNodeCanvas').then((m) => m.SpotNodeCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center p-10">
        <SpotNodeStatic variant="mark" className="max-w-[min(60%,22rem)] opacity-80" />
      </div>
    ),
  },
);

/**
 * The hero and the Growth Leak Map, built as one continuous sequence.
 *
 * They share a single sticky canvas and a single scrubbed timeline: the object
 * sits at rest in the hero, then morphs — continuously, never in discrete
 * keyframes — into the six connected nodes as the visitor scrolls into the leak
 * section. That is one geometry on one timeline, which is why these two
 * sections live in one component rather than two.
 *
 * All copy here is real HTML rendered on the server, so the page is fully
 * readable and crawlable whether or not the canvas ever mounts.
 */
export function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      // Snap straight to the formed state; SpotNode reads this and skips the
      // scrubbed animation entirely.
      progressRef.current = 1;
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative bg-navy text-paper">
      <div
        aria-hidden="true"
        className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
      />

      {/* Sticky canvas layer. Full-bleed, no overflow-hidden ancestor smaller
          than the object, so nothing can clip it at any breakpoint. */}
      <div className="pointer-events-none sticky top-0 z-0 h-[100svh] w-full">
        <SpotNodeCanvas
          className="pointer-events-auto absolute inset-0 h-full w-full"
          progressRef={progressRef}
          activeNode={activeNode}
          onNodeHover={setActiveNode}
        />
      </div>

      {/* Content overlaid on the canvas. The wrapper is pointer-events-none so
          hover still reaches the 3D nodes through empty space; interactive
          children re-enable it individually. */}
      <div className="pointer-events-none relative z-10 -mt-[100svh]">
        {/* ---- Hero ---- */}
        <div
          ref={heroRef}
          className="flex min-h-[100svh] items-end px-5 pb-16 pt-32 sm:px-8 lg:items-center lg:px-12 lg:pb-24 lg:pt-28"
        >
          <div className="mx-auto w-full max-w-shell">
            <GlassPanel
              on="navy"
              className="pointer-events-auto max-w-[42rem] p-7 sm:p-9 lg:p-11"
            >
              <p className="kicker text-emerald-400">{HERO.eyebrow}</p>

              <h1 className="mt-5 text-h1">{HERO.h1}</h1>

              <p className="mt-6 max-w-[46ch] text-body-lg text-paper/80">{HERO.subhead}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={HERO.primaryCta.href} variant="primary" size="lg">
                  {HERO.primaryCta.label}
                </Button>
                <Button href={HERO.secondaryCta.href} variant="onNavy" size="lg">
                  {HERO.secondaryCta.label}
                </Button>
              </div>

              <p className="mt-6 text-micro text-paper/55">{HERO.microcopy}</p>
            </GlassPanel>
          </div>
        </div>

        {/* ---- Growth Leak Map ---- */}
        <section
          aria-labelledby="leak-heading"
          className="min-h-[100svh] px-5 pb-24 pt-10 sm:px-8 lg:px-12"
        >
          <div className="mx-auto w-full max-w-shell">
            <div className="pointer-events-auto max-w-[52rem]">
              <p className="kicker text-emerald-400">
                <span
                  className="mr-3 inline-block h-px w-8 bg-emerald align-middle"
                  aria-hidden="true"
                />
                {LEAK_SECTION.kicker}
              </p>
              <h2 id="leak-heading" className="mt-5 text-h2">
                {LEAK_SECTION.heading}
              </h2>
              <p className="mt-6 max-w-[62ch] text-body text-paper/75">{LEAK_SECTION.intro}</p>
            </div>

            <ul className="pointer-events-auto mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {LEAKS.map((leak, i) => {
                const isActive = activeNode === i;
                return (
                  <li key={leak.id}>
                    {/*
                      A button, not a hover-only div: the map has to be operable
                      by keyboard and touch, and the description must stay in
                      the DOM for assistive tech and crawlers rather than being
                      conditionally rendered.
                    */}
                    <button
                      type="button"
                      onMouseEnter={() => setActiveNode(i)}
                      onMouseLeave={() => setActiveNode(null)}
                      onFocus={() => setActiveNode(i)}
                      onBlur={() => setActiveNode(null)}
                      onClick={() => setActiveNode(isActive ? null : i)}
                      aria-pressed={isActive}
                      className={cn(
                        'h-full w-full rounded-node border p-5 text-left transition-colors duration-300 ease-spot',
                        isActive
                          ? 'border-emerald bg-emerald/[0.09]'
                          : 'border-paper/15 bg-paper/[0.03] hover:border-paper/30',
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            'font-display text-[0.78rem] font-semibold tabular-nums transition-colors duration-300',
                            isActive ? 'text-emerald-400' : 'text-paper/60',
                          )}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={cn(
                            'font-display text-h4 transition-colors duration-300',
                            isActive ? 'text-emerald-400' : 'text-paper',
                          )}
                        >
                          {leak.title}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'mt-2.5 block text-[0.95rem] leading-relaxed transition-colors duration-300',
                          isActive ? 'text-paper/90' : 'text-paper/60',
                        )}
                      >
                        {leak.description}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
