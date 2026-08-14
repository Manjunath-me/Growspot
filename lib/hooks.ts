'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks a media query, SSR-safe.
 *
 * Returns `false` during server render and on first paint, then updates after
 * mount. Consumers must therefore treat `false` as "assume the conservative
 * case" — for motion queries that means motion is only enabled once we have
 * positively confirmed the user allows it.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);

    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** True when the visitor has asked for reduced motion. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** True for mouse/trackpad. Cursor-follow and magnetic effects are gated on this. */
export function usePointerFine(): boolean {
  return useMediaQuery('(pointer: fine)');
}

/**
 * Coarse device-capability check for the 3D layer.
 *
 * Low-core devices get fewer geometry segments, a capped pixel ratio and no
 * cursor-follow. Deliberately conservative: unknown hardware is treated as low.
 */
export function useIsLowPowerDevice(): boolean {
  const [isLow, setIsLow] = useState(true);

  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 0;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const smallViewport = window.innerWidth < 768;
    setIsLow(cores > 0 && cores < 4 ? true : coarse || smallViewport);
  }, []);

  return isLow;
}

/** True once the component has mounted on the client. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
