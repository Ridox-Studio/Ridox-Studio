"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { FloatingTrigger } from "@/app/components/navigation/FloatingTrigger";
import { GlassPill } from "@/app/components/navigation/GlassPill";
import { useHydrated } from "@/app/hooks/useHydrated";
import { useTransition } from "@/app/components/transitions/TransitionContext";

/**
 * The overlay is only needed once someone opens it, so it is its own chunk,
 * prefetched when the browser goes idle. It carries no SEO weight: the links
 * crawlers read are the pill's and the footer's, both in the server HTML.
 */
const loadMenu = () => import("@/app/components/navigation/FullScreenMenu");
const FullScreenMenu = dynamic(() => loadMenu().then((mod) => mod.FullScreenMenu), {
  ssr: false,
});

/** Leave the top on purpose, not on a stray scroll tick. */
const COLLAPSE_AT = 80;
/** Lower than COLLAPSE_AT so hovering around the line does not flicker. */
const EXPAND_AT = 24;

function useDocked(): boolean {
  const [docked, setDocked] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setDocked((current) => (current ? y < COLLAPSE_AT : y <= EXPAND_AT));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return docked;
}

/**
 * One navigation in two states. At the top of the page it is a glass pill
 * with the links written out; once the reader scrolls, the pill shrinks and
 * flies to the floating trigger, wherever they last parked it.
 */
export function SiteNav() {
  const docked = useDocked();
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const { covered } = useTransition();
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const idle =
      window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    idle(() => void loadMenu());
  }, []);

  // Menu links close the overlay themselves via onNavigate; this covers the
  // one path they cannot: the browser's own back/forward buttons.
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  const toggle = useCallback(() => setOpen((value) => !value), []);
  const dismiss = useCallback(() => setOpen(false), []);

  // The doors closing should never leave a stray menu floating on top.
  const expanded = open && !covered;

  return (
    <>
      <GlassPill
        docked={docked}
        expanded={expanded}
        onToggle={toggle}
        onNavigate={dismiss}
        targetRef={triggerRef}
      />
      {/* Client only: its first render reads the reader's saved position. The
          pill is the navigation until then, and without JavaScript. */}
      {hydrated && (
        <FloatingTrigger
          ref={triggerRef}
          visible={!docked}
          expanded={expanded}
          onToggle={toggle}
        />
      )}
      <AnimatePresence>
        {expanded && <FullScreenMenu onDismiss={dismiss} />}
      </AnimatePresence>
    </>
  );
}
