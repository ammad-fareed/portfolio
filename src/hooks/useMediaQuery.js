import { useCallback, useLayoutEffect, useEffect, useSyncExternalStore } from "react";

/**
 * Layout effect that degrades to a no-op during server rendering, so the
 * prerender step can render the same tree without React warnings.
 */
export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * SSR-safe media query hook.
 *
 * `useSyncExternalStore` is given a server snapshot of `false`, and React
 * reuses that snapshot while hydrating. The prerendered HTML and the first
 * client render therefore always agree; the real match is applied in the
 * commit right after hydration.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(
    () => window.matchMedia(query).matches,
    [query],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");
