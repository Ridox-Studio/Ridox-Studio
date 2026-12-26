"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { FloatingTrigger } from "@/app/components/navigation/FloatingTrigger";
import { GlassPill } from "@/app/components/navigation/GlassPill";
import { useHasRoom, useIsShort } from "@/app/hooks/useMediaQuery";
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

/** Ignores the few pixels a resting thumb moves. */
const DIRECTION_THRESHOLD = 8;

/** True while the reader scrolls down, false as soon as they scroll back up. */
function useScrollingDown(): boolean {
  const [down, setDown] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      // Safari reports positions past both ends while the page bounces.
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(end, 0));
      if (y < COLLAPSE_AT) {
        last = y;
        setDown(false);
        return;
      }
      if (Math.abs(y - last) < DIRECTION_THRESHOLD) return;
      setDown(y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return down;
}

/**
 * Desktop: one navigation in two states. At the top of the page it is a glass
 * pill with the links written out; once the reader scrolls, the pill shrinks
 * and flies to the floating trigger, wherever they last parked it.
 *
 * Phones: only the pill, always on screen, so the menu is one tap away. A
 * floating button covers content on a narrow screen. Held sideways a phone is
 * too short to spare the space, so there the pill slides away while reading
 * down and returns on scrolling up.
 */
export function SiteNav() {
  const hasRoom = useHasRoom();
  const short = useIsShort();
  const atTop = useDocked();
  const scrollingDown = useScrollingDown();
  const docked = !hasRoom || atTop;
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
        tucked={short && scrollingDown && !expanded}
        expanded={expanded}
        onToggle={toggle}
        onNavigate={dismiss}
        targetRef={triggerRef}
      />
      {/* Never on a phone, and client only (the query is false on the server):
          its first render reads the reader's saved position. */}
      {hasRoom && (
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
