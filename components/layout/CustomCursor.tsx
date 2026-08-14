'use client';

import { useEffect, useRef, useState } from 'react';

import { usePointerFine, usePrefersReducedMotion } from '@/lib/hooks';

/**
 * Precision cursor: a small ink dot with a trailing ring that widens over
 * interactive elements.
 *
 * Mounted only on fine pointers, and never under reduced motion — the native
 * cursor is restored in both cases so nothing becomes un-clickable. Positions
 * are written straight to the transform in a rAF loop rather than through React
 * state, so movement never triggers a re-render.
 */
export function CustomCursor() {
  const pointerFine = usePointerFine();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = pointerFine && !reducedMotion;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { ...target };
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      setInteractive(Boolean(el?.closest('a, button, input, select, textarea, [role="button"]')));
    };

    const onLeave = () => setVisible(false);

    const render = () => {
      // Ring lags the dot slightly, giving the cursor a sense of weight.
      ring.x += (target.x - ring.x) * 0.18;
      ring.y += (target.y - ring.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 rounded-full border border-emerald transition-[width,height,opacity] duration-300 ease-spot"
        style={{
          width: interactive ? 44 : 26,
          height: interactive ? 44 : 26,
          opacity: visible ? (interactive ? 0.9 : 0.45) : 0,
        }}
      />
      {/* Emerald rather than ink: the cursor crosses navy and paper sections
          constantly, and an ink dot vanishes against the navy hero — the one
          place the cursor matters most, since it drives the 3D object's tilt. */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-emerald transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      />
    </div>
  );
}
