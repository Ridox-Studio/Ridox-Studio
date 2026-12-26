"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Media query state without a setState-in-effect cascade. The server snapshot
 * is always `false`, so SSR markup matches the first client paint.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True on viewports at or above the `md` breakpoint (768px). */
export function useIsDesktop() {
  return useMediaQuery("(min-width: 48rem)");
}

/**
 * False on a phone, whichever way it is held: sideways, a phone is wide enough
 * for `md` but far too short for anything that floats or pins. Matches the
 * `roomy` variant in globals.css.
 */
export function useHasRoom() {
  return useMediaQuery("(min-width: 48rem) and (min-height: 30rem)");
}

/** True on a phone held sideways: the height half of useHasRoom(). */
export function useIsShort() {
  return useMediaQuery("not all and (min-height: 30rem)");
}

/** True when a real pointer exists — gates every cursor-driven effect. */
export function useHasPointer() {
  return useMediaQuery("(hover: hover)");
}
