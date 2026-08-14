import { GlassPanel } from '@/components/glass/GlassPanel';
import { SpotNodeStatic } from '@/components/3d/SpotNodeStatic';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Closing call-to-action band. Navy, glass panel, and a quiet static Spot Node
 * motif — the ambient variant, never a second interactive 3D scene.
 */
export function CtaBand({
  heading,
  body,
  ctaLabel,
  ctaHref,
}: {
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy py-section text-paper">
      <div
        aria-hidden="true"
        className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
      />

      {/* Ambient motif, deliberately clipped to the band's edge as a background
          texture — this is decoration, not the signature object. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 hidden w-[26rem] -translate-y-1/2 opacity-[0.09] lg:block"
      >
        <SpotNodeStatic variant="nodes" />
      </div>

      <div className="relative mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12">
        <Reveal>
          <GlassPanel on="navy" className="max-w-[46rem] p-8 sm:p-10 lg:p-14">
            <h2 className="text-h2">{heading}</h2>
            <p className="mt-5 max-w-[52ch] text-body-lg text-paper/75">{body}</p>
            <div className="mt-8">
              <Button href={ctaHref} variant="primary" size="lg">
                {ctaLabel}
              </Button>
            </div>
          </GlassPanel>
        </Reveal>
      </div>
    </section>
  );
}
