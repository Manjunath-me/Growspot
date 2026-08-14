import { SpotNodeStatic } from '@/components/3d/SpotNodeStatic';
import { Button } from '@/components/ui/Button';

/**
 * 404. Uses the static "disconnected node" variant of the Spot Node rather than
 * mounting the interactive scene — a broken link is not the place to spend a
 * WebGL context.
 */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center bg-navy px-5 py-40 text-paper sm:px-8 lg:px-12">
      <div
        aria-hidden="true"
        className="ambient-brackets-on-navy pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto grid w-full max-w-shell items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="kicker text-emerald-400">
            <span
              className="mr-3 inline-block h-px w-8 bg-emerald align-middle"
              aria-hidden="true"
            />
            404 — page not found
          </p>
          <h1 className="mt-5 text-h1">This page leaked.</h1>
          <p className="mt-6 max-w-[46ch] text-body-lg text-paper/75">
            Even the best systems have gaps. Let’s get you back on track.
          </p>
          <div className="mt-9">
            <Button href="/" variant="primary" size="lg">
              Back to Home
            </Button>
          </div>
        </div>

        <div className="lg:pl-8">
          <SpotNodeStatic variant="disconnected" className="opacity-70" />
        </div>
      </div>
    </section>
  );
}
