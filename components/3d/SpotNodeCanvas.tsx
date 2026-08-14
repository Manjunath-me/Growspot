'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { usePointerFine, usePrefersReducedMotion } from '@/lib/hooks';

import { SpotNode } from './SpotNode';
import { SpotNodeStatic } from './SpotNodeStatic';
import type { MorphLayout } from './markGeometry';

/** One-off WebGL capability probe. Returns false if a context cannot be created. */
function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ??
        canvas.getContext('webgl') ??
        canvas.getContext('experimental-webgl'),
    );
  } catch {
    return false;
  }
}

export type SpotNodeCanvasProps = {
  progressRef: React.MutableRefObject<number>;
  activeNode: number | null;
  onNodeHover: (index: number | null) => void;
  className?: string;
};

/**
 * Canvas wrapper for the signature object.
 *
 * Owns every responsive and capability decision so the scene itself stays pure:
 * WebGL detection, pixel-ratio capping, off-screen render pausing, the
 * wide/stacked target layout, and the pointer feed.
 *
 * The canvas is full-bleed within its section and has no overflow-hidden
 * ancestor sized smaller than the object — combined with the bounding-sphere
 * camera fit in SpotNode, that is what keeps the object un-cropped at every
 * breakpoint and interaction state.
 */
export function SpotNodeCanvas({
  progressRef,
  activeNode,
  onNodeHover,
  className,
}: SpotNodeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();

  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [width, setWidth] = useState(1280);
  const [lowPower, setLowPower] = useState(true);

  useEffect(() => {
    setWebgl(detectWebGL());
    const cores = navigator.hardwareConcurrency ?? 0;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setLowPower((cores > 0 && cores < 4) || coarse || window.innerWidth < 768);
  }, []);

  // Track the container's own width rather than the viewport, so the layout
  // decision stays correct regardless of surrounding padding.
  //
  // Measured from both a ResizeObserver and window resize. ResizeObserver is
  // the accurate signal, but it is not guaranteed to deliver its initial
  // callback in every environment, so the direct measurement below is what
  // actually seeds the value.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  /**
   * Kick React Three Fiber's internal measurement.
   *
   * `<Canvas>` only creates its renderer once react-use-measure reports a
   * non-zero size, and that measurement comes from a ResizeObserver whose
   * initial callback does not fire in every environment. When it doesn't, the
   * canvas is left at its 300x150 default and nothing ever renders. Dispatching
   * one resize event after mount gives react-use-measure a signal it always
   * acts on. Harmless where the observer already worked — the measured size is
   * identical.
   */
  useEffect(() => {
    if (webgl !== true) return;

    let raf = 0;
    const nudge = () => window.dispatchEvent(new Event('resize'));
    raf = requestAnimationFrame(nudge);
    const timer = window.setTimeout(nudge, 300);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [webgl]);

  // Pause the render loop whenever the canvas is off-screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { rootMargin: '120px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!pointerFine) return;
      const rect = e.currentTarget.getBoundingClientRect();
      pointerRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
      };
    },
    [pointerFine],
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current = { x: 0, y: 0 };
  }, []);

  const layout: MorphLayout = width < 720 ? 'stacked' : 'wide';
  // Only shift the object off-centre once there is genuinely a two-column hero.
  const offsetXIdle = width >= 1024 ? 1.15 : 0;
  const dpr = useMemo<[number, number]>(() => [1, lowPower ? 1.5 : 2], [lowPower]);

  const poster = (
    <div className="flex h-full w-full items-center justify-center p-10">
      <SpotNodeStatic variant="mark" className="max-w-[min(60%,22rem)] opacity-90" />
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {webgl === false ? (
        // WebGL unavailable — the page still shows the object, just not live.
        poster
      ) : webgl === null ? (
        poster
      ) : (
        <Canvas
          dpr={dpr}
          frameloop={visible ? 'always' : 'never'}
          // Measure synchronously and without scroll tracking. The default
          // debounced, scroll-aware measure can settle at zero inside a sticky
          // container, which leaves the canvas at its 300x150 default and stops
          // the renderer from ever initialising.
          resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}
          gl={{ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' }}
          camera={{ fov: 42, position: [0, 0, 9], near: 0.1, far: 100 }}
          // Decorative: the meaningful content is the HTML list beside it.
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <SpotNode
              progressRef={progressRef}
              pointerRef={pointerRef}
              layout={layout}
              lowPower={lowPower}
              enableTilt={pointerFine && !reducedMotion}
              reducedMotion={reducedMotion}
              activeNode={activeNode}
              onNodeHover={onNodeHover}
              offsetXIdle={offsetXIdle}
            />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
