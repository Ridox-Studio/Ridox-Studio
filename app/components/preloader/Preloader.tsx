"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SLASH } from "@/app/lib/motion";
import { hasSeenIntro, markIntroSeen } from "@/app/components/preloader/intro";

/**
 * The wordmark painted on the closed door. Rendered once inside EACH half at
 * identical coordinates, so the two clipped copies line up into one continuous
 * lockup — the diagonal slash cuts through the letters rather than between
 * them, and the word tears along that line as the halves part.
 */
function DoorWordmark() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col items-center justify-center text-surface-void"
    >
      <span className="type-door font-display">RIDOX</span>
      <span className="type-door font-display">STUDIO</span>
    </div>
  );
}

const noSubscription = () => () => {};

/**
 * Section 6.1 — the controlled reveal.
 *
 * Homepage only, once per visit. Someone arriving from a search result on any
 * other page came for that page, so nothing stands in front of it.
 *
 * It renders during SSR too: the overlay must own the very first painted frame,
 * otherwise the reader sees the page before the curtain drops.
 *
 * The whole sequence is CSS (globals.css, "Intro"), so it starts with the first
 * paint and always ends on time. It used to wait for every script and image,
 * which held readers on slow connections behind it indefinitely. React only
 * records that it played, and lets the reader skip it. Reduced motion and
 * minimal mode never show it.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [skipped, setSkipped] = useState(false);
  const seen = useSyncExternalStore(noSubscription, hasSeenIntro, () => false);
  const active = !skipped && !seen;

  // The scripts can arrive after the curtain has already gone.
  useEffect(() => {
    const node = ref.current;
    if (node && getComputedStyle(node).visibility === "hidden") markIntroSeen();
  }, []);

  if (!active) return null;

  return (
    // data-nosnippet keeps the loader copy out of Google's result snippets,
    // since this overlay is the first text in the server-rendered HTML.
    <div
      ref={ref}
      id="ridox-preloader"
      data-nosnippet
      className="fixed inset-0 z-[60] touch-none overflow-hidden"
      onAnimationEnd={(event) => {
        if (event.animationName === "intro-gone") markIntroSeen();
      }}
    >
      {/* The initial load is the Redox Door already shut: the same two
          halves, holding the sliding duality, then parting on reveal.
          Larger than the screen by more than they slide, so the page never
          shows at the edges. */}
      <div
        className="intro-half absolute inset-[-12%] bg-amber-400 [--intro-side:1]"
        style={{ clipPath: SLASH.amberHalf }}
      >
        <DoorWordmark />
      </div>
      <div
        className="intro-half absolute inset-[-12%] bg-indigo-300 [--intro-side:-1]"
        style={{ clipPath: SLASH.indigoHalf }}
      >
        <DoorWordmark />
      </div>

      {/* No logo mark here — the two halves ARE the mark at viewport scale,
          so a second one just competes with them. */}
      <div className="intro-chrome absolute inset-0">
        <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[0.6875rem] text-surface-void md:left-8 md:translate-x-0">
          Initializing Redox Engine
          <span aria-hidden="true" className="intro-cursor">
            _
          </span>
        </p>

        {/* Skipping the intro skips the intro — nothing more. Turning motion
            off site-wide is a separate, labelled choice in the footer. */}
        <button
          type="button"
          onClick={() => {
            markIntroSeen();
            setSkipped(true);
          }}
          className="absolute top-6 right-6 flex min-h-11 min-w-11 items-center rounded-sm px-3 font-body text-sm font-semibold text-surface-void underline decoration-surface-void/40 underline-offset-4"
        >
          Skip intro →
        </button>
      </div>
    </div>
  );
}
