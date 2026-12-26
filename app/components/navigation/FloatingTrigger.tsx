"use client";

import { animate, m, useMotionValue } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import clsx from "clsx";
import { EASING } from "@/app/lib/motion";
import { Logo } from "@/app/components/shared/Logo";
import { useTransition } from "@/app/components/transitions/TransitionContext";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

/** How long the pill takes to reach the trigger. Shared with GlassPill. */
export const PILL_FLIGHT_SECONDS = 0.55;

type Zone = "amber" | "indigo" | "neutral";

/**
 * Section 5.3 — the trigger's border tracks which zone the reader is in.
 * Sections opt in by setting `data-zone="amber" | "indigo"`.
 */
function useScrollZone(): Zone {
  const pathname = usePathname();
  // Tagged with the route it was observed on, so a stale zone from the
  // previous page can never bleed through before the observer re-runs.
  const [seen, setSeen] = useState<{ path: string; zone: Zone } | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-zone]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const zone = ((visible.target as HTMLElement).dataset.zone as Zone) ?? "neutral";
        setSeen({ path: window.location.pathname, zone });
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-20% 0px -20% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return seen?.path === pathname ? seen.zone : "neutral";
}

/** Where the reader last parked the trigger, as an offset from its resting
 *  bottom-right corner. Persisted so it survives reloads and route changes. */
const POSITION_KEY = "ridox:nav-trigger-offset";
/** Matches the resting inset (1.5rem) and the button box (size-12 = 3rem). */
const EDGE_GAP = 24;
export const BUTTON_SIZE = 48;

function bounds() {
  // The button rests at bottom-right; offsets only ever move it up / left.
  return {
    minX: -(window.innerWidth - BUTTON_SIZE - EDGE_GAP * 2),
    minY: -(window.innerHeight - BUTTON_SIZE - EDGE_GAP * 2),
  };
}

function clampOffset(x: number, y: number) {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  const { minX, minY } = bounds();
  return {
    x: Math.min(0, Math.max(minX, x)),
    y: Math.min(0, Math.max(minY, y)),
  };
}

type Edge = "left" | "right" | "top" | "bottom";

/** Pull the button to whichever of the four window edges is closest. */
function snapToNearestEdge(x: number, y: number): { x: number; y: number; edge: Edge } {
  const { minX, minY } = bounds();
  const clamped = clampOffset(x, y);
  // Gap between the button and each edge, in the button's own offset space.
  const toLeft = clamped.x - minX;
  const toRight = -clamped.x;
  const toTop = clamped.y - minY;
  const toBottom = -clamped.y;
  const nearest = Math.min(toLeft, toRight, toTop, toBottom);

  if (nearest === toLeft) return { x: minX, y: clamped.y, edge: "left" };
  if (nearest === toRight) return { x: 0, y: clamped.y, edge: "right" };
  if (nearest === toTop) return { x: clamped.x, y: minY, edge: "top" };
  return { x: clamped.x, y: 0, edge: "bottom" };
}

/** Where the hint label sits so it stays on-screen for a given parked edge. */
const TOOLTIP_POSITION: Record<Edge, string> = {
  left: "left-full ml-2 top-1/2 -translate-y-1/2",
  right: "right-full mr-2 top-1/2 -translate-y-1/2",
  top: "top-full mt-2 right-0",
  bottom: "bottom-full mb-2 right-0",
};

function readSavedPosition(): { x: number; y: number; edge: Edge } {
  let start = { x: 0, y: 0 };
  try {
    const saved = window.localStorage.getItem(POSITION_KEY);
    if (saved) start = JSON.parse(saved) as { x: number; y: number };
  } catch {
    // Malformed or unavailable: rest at the default corner.
  }
  return snapToNearestEdge(start.x || 0, start.y || 0);
}

/**
 * Drag-to-reposition for the trigger, with the position remembered locally.
 *
 * The saved position is the motion values' INITIAL value, not something set in
 * an effect: LazyMotion loads the animation code after mount, and a value set
 * before it arrives never reached the element.
 */
function useDraggablePosition() {
  const [initial] = useState(readSavedPosition);
  const x = useMotionValue(initial.x);
  const y = useMotionValue(initial.y);
  // Which window edge the button is parked against — drives where the hint
  // label sits so it never renders off-screen.
  const [edge, setEdge] = useState<Edge>(initial.edge);
  // Set the instant a drag crosses the threshold; read by the click handler so
  // releasing a drag over the button does not also toggle the menu.
  const draggedRef = useRef(false);

  const persist = useCallback((next: { x: number; y: number; edge: Edge }) => {
    setEdge(next.edge);
    try {
      window.localStorage.setItem(
        POSITION_KEY,
        JSON.stringify({ x: next.x, y: next.y }),
      );
    } catch {
      // Private mode / disabled storage — the position just will not persist.
    }
  }, []);

  useEffect(() => {
    const onResize = () => {
      // Edges have moved — keep the button pinned to the nearest one.
      const snapped = snapToNearestEdge(x.get(), y.get());
      x.set(snapped.x);
      y.set(snapped.y);
      persist(snapped);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [x, y, persist]);

  const onDragEnd = useCallback(() => {
    const next = snapToNearestEdge(x.get(), y.get());
    const spring = { type: "spring" as const, stiffness: 500, damping: 40 };
    animate(x, next.x, spring);
    animate(y, next.y, spring);
    persist(next);
    // Let the click event that follows the release see the drag, then clear.
    requestAnimationFrame(() => {
      draggedRef.current = false;
    });
  }, [x, y, persist]);

  const onDragStart = useCallback(() => {
    draggedRef.current = true;
  }, []);

  return { x, y, edge, draggedRef, onDragStart, onDragEnd };
}

/**
 * The navigation once the reader is scrolling: a small mark that opens the
 * full-screen menu and can be parked against any window edge. At the top of
 * the page GlassPill stands in for it (see SiteNav).
 */
export function FloatingTrigger({
  ref,
  visible,
  expanded,
  onToggle,
}: {
  ref: RefObject<HTMLButtonElement | null>;
  /** False while the pill is docked at the top. */
  visible: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { covered } = useTransition();
  const reduce = useReducedMotion();
  const zone = useScrollZone();
  const drag = useDraggablePosition();
  const shown = visible && !covered;

  return (
    <m.button
      ref={ref}
      type="button"
      // Out of the tab order and the accessibility tree while the pill has
      // the job, not merely transparent.
      inert={!visible}
      onClick={() => {
        // A release that ended a drag should not also toggle the menu.
        if (drag.draggedRef.current) return;
        onToggle();
      }}
      aria-expanded={expanded}
      aria-label={expanded ? "Close menu" : "Open menu"}
      drag
      dragMomentum={false}
      dragElastic={0}
      onDragStart={drag.onDragStart}
      onDragEnd={drag.onDragEnd}
      style={{ x: drag.x, y: drag.y, touchAction: "none" }}
      className={clsx(
        "glass group fixed z-[45] flex size-12 cursor-pointer items-center justify-center rounded-xl border-2 transition-colors duration-500 active:cursor-grabbing",
        "right-[max(1.5rem,env(safe-area-inset-right))] bottom-[max(1.5rem,env(safe-area-inset-bottom))]",
        zone === "amber" && "border-amber-400",
        zone === "indigo" && "border-indigo-300",
        zone === "neutral" && "border-edge-visible",
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: shown ? 1 : 0 }}
      transition={{
        // Arrives as the pill lands on it; leaves at once so the pill can lift off.
        duration: 0.15,
        delay: shown && !reduce ? PILL_FLIGHT_SECONDS - 0.12 : 0,
        ease: EASING.snap,
      }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
    >
      {!expanded && (
        <span
          aria-hidden="true"
          className={clsx(
            "pointer-events-none absolute hidden whitespace-nowrap rounded-md border border-edge-subtle bg-surface-card px-2 py-1 font-body text-xs text-content-secondary opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block",
            TOOLTIP_POSITION[drag.edge],
          )}
        >
          Hold &amp; drag to move
        </span>
      )}
      <Logo size={26} animation={reduce || expanded ? "static" : "pulse"} />
    </m.button>
  );
}
