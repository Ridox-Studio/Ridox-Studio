"use client";

import { useMotionPrefs } from "@/app/components/providers/MotionProvider";
import { useMediaQuery } from "@/app/hooks/useMediaQuery";

/**
 * The OS setting, hydration-safe. framer-motion's own hook reads it during the
 * first client render, which mismatched the server HTML for every reader with
 * reduced motion on and made React rebuild the page.
 */
export function useOsReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/**
 * Single source of truth for "should this component animate?".
 *
 * Returns true when the reader has opted into minimal mode (Section 12.3), or
 * when the OS asks for reduced motion and they have not explicitly overridden
 * it. Every animated component gates on this and falls back to a plain fade.
 */
export function useReducedMotion(): boolean {
  const osReduce = useOsReducedMotion();
  const { minimal, forceFull } = useMotionPrefs();

  if (minimal) return true;
  if (forceFull) return false;
  return osReduce;
}
