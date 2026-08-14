'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Repeat, Rocket, SearchCheck, Wrench } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { GlassPanel } from '@/components/glass/GlassPanel';
import { NINETY_DAY, PHASES } from '@/content/method';
import { cn } from '@/lib/cn';
import { usePrefersReducedMotion } from '@/lib/hooks';

const icons = {
  'search-check': SearchCheck,
  wrench: Wrench,
  rocket: Rocket,
  repeat: Repeat,
} as const;

/**
 * The 90-Day Enquiry Growth System as a pinned feature-switcher.
 *
 * The viewport pins while the four phases crossfade inside a glass panel as the
 * visitor scrolls through a fixed section height. Under reduced motion the pin
 * is skipped entirely and all four phases render as a plain stacked list, so no
 * content depends on the animation running.
 */
export function PinnedPhases() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      // One viewport of scroll per phase.
      end: () => `+=${PHASES.length * 100}%`,
      pin: true,
      pinSpacing: true,
      scrub: true,
      onUpdate: (self) => {
        const index = Math.min(
          PHASES.length - 1,
          Math.floor(self.progress * PHASES.length),
        );
        setActive(index);
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  // Reduced motion: a plain, complete list. No pin, no crossfade.
  if (reducedMotion) {
    return (
      <div className="mt-12 space-y-4">
        {PHASES.map((phase) => {
          const Icon = icons[phase.icon];
          return (
            <GlassPanel key={phase.id} on="navy" className="p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-emerald-400" aria-hidden="true" strokeWidth={1.7} />
                <span className="font-display text-[0.8rem] font-semibold tabular-nums text-paper/60">
                  {phase.index}
                </span>
                <h3 className="font-display text-h3">{phase.title}</h3>
              </div>
              <p className="mt-4 max-w-[58ch] text-body text-paper/75">{phase.description}</p>
            </GlassPanel>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="flex min-h-[100svh] items-center py-16">
      <div className="w-full">
        {/* Phase rail — also the accessible list of all four phases. */}
        <ol className="flex flex-wrap gap-2">
          {PHASES.map((phase, i) => (
            <li key={phase.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={active === i ? 'step' : undefined}
                className={cn(
                  'flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9rem] font-medium transition-colors duration-300 ease-spot',
                  active === i
                    ? 'border-emerald bg-emerald/10 text-emerald-400'
                    : 'border-paper/18 text-paper/65 hover:border-paper/40 hover:text-paper',
                )}
              >
                <span className="tabular-nums opacity-70">{phase.index}</span>
                {phase.title}
              </button>
            </li>
          ))}
        </ol>

        <GlassPanel on="navy" className="relative mt-6 min-h-[19rem] p-8 sm:p-10 lg:p-12">
          {PHASES.map((phase, i) => {
            const Icon = icons[phase.icon];
            const isActive = active === i;
            return (
              <div
                key={phase.id}
                // Inactive phases stay in the DOM and are hidden from assistive
                // tech, rather than being unmounted — the crossfade is purely
                // visual and must not change what content exists.
                aria-hidden={!isActive}
                className={cn(
                  'transition-opacity duration-500 ease-spot',
                  isActive
                    ? 'relative opacity-100'
                    : 'pointer-events-none absolute inset-0 p-8 opacity-0 sm:p-10 lg:p-12',
                )}
              >
                <Icon className="h-7 w-7 text-emerald-400" aria-hidden="true" strokeWidth={1.5} />
                <p className="mt-6 font-display text-[0.82rem] font-semibold tabular-nums text-paper/60">
                  Phase {phase.index}
                </p>
                <h3 className="mt-2 font-display text-h2">{phase.title}</h3>
                <p className="mt-5 max-w-[58ch] text-body-lg text-paper/75">
                  {phase.description}
                </p>
              </div>
            );
          })}
        </GlassPanel>

        <p className="mt-6 max-w-[62ch] text-micro text-paper/50">
          {NINETY_DAY.measurePreamble}
        </p>
      </div>
    </div>
  );
}
