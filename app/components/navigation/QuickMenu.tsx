"use client";

import type { RefObject } from "react";
import { NAV_ITEMS } from "@/app/lib/site";
import { TransitionLink } from "@/app/components/transitions/TransitionLink";

/** The Menu button's popoverTarget. */
export const QUICK_MENU_ID = "quick-menu";

/**
 * The phone menu until the full-screen one has loaded. A native popover: the
 * browser opens and closes it, so it works before (or without) any script.
 */
export function QuickMenu({ ref }: { ref: RefObject<HTMLElement | null> }) {
  return (
    <nav
      ref={ref}
      id={QUICK_MENU_ID}
      popover="auto"
      aria-label="Quick menu"
      // Sits under the pill: its top inset, its height, and a small gap.
      className="pointer-events-auto fixed inset-x-4 top-[calc(max(1rem,env(safe-area-inset-top))+4.125rem)] bottom-auto mx-auto max-h-[calc(100svh-6rem)] w-auto max-w-sm overflow-y-auto rounded-2xl border border-edge-visible bg-surface-card p-2 md:hidden"
    >
      <ul>
        {[{ label: "Home", href: "/" }, ...NAV_ITEMS].map((item) => (
          <li key={item.href}>
            <TransitionLink
              href={item.href}
              label={item.label}
              onNavigate={() => ref.current?.hidePopover?.()}
              className="flex min-h-12 items-center rounded-xl px-4 font-display text-lg font-bold text-content-primary hover:bg-content-primary/10 hover:text-amber-400"
            >
              {item.label}
            </TransitionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
