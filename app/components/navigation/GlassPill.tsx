"use client";

import { m, useAnimationControls } from "framer-motion";
import { ArrowLeft, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type RefObject } from "react";
import clsx from "clsx";
import { EASING } from "@/app/lib/motion";
import { FOOTER_ITEMS, NAV_ITEMS, SITE } from "@/app/lib/site";
import { Logo } from "@/app/components/shared/Logo";
import {
  BUTTON_SIZE,
  PILL_FLIGHT_SECONDS,
} from "@/app/components/navigation/FloatingTrigger";
import { QUICK_MENU_ID, QuickMenu } from "@/app/components/navigation/QuickMenu";
import { TransitionLink } from "@/app/components/transitions/TransitionLink";
import { useTransition } from "@/app/components/transitions/TransitionContext";
import { useHydrated } from "@/app/hooks/useHydrated";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

/**
 * The pill's button asks for the action. Everywhere else (footer, full menu,
 * page title) the same page is called "Contact", which is what people search.
 */
const CTA_LABEL = "Start a project";

const PAGES = [{ label: "Home", href: "/" }, ...NAV_ITEMS, ...FOOTER_ITEMS];

/** "/work/netcart" -> "/work", "/work" -> "/". Always somewhere real. */
function parentOf(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  return segments.length <= 1 ? "/" : `/${segments.slice(0, -1).join("/")}`;
}

function labelFor(pathname: string): string {
  return (
    PAGES.find((page) => page.href === pathname)?.label ??
    // A deep link: name it after its section rather than its slug.
    PAGES.find((page) => page.href === parentOf(pathname))?.label ??
    "Back"
  );
}

/**
 * Resolves a destination rather than calling history.back(): a reader who
 * arrived from a search result has no in-app history, and back() would throw
 * them off the site.
 *
 * Waits for hydration: the live homepage was prerendered under a different
 * pathname than the browser sees, which baked a "Back to Home" button into
 * the homepage itself.
 */
function BackLink({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const { previousPath } = useTransition();

  if (!hydrated || pathname === "/") return null;

  const destination = previousPath ?? parentOf(pathname);
  const label = labelFor(destination);

  return (
    <TransitionLink
      href={destination}
      label={label}
      onNavigate={onNavigate}
      aria-label={`Back to ${label}`}
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-content-secondary transition-colors hover:bg-content-primary/10 hover:text-amber-400"
    >
      <ArrowLeft size={18} aria-hidden="true" />
    </TransitionLink>
  );
}

/** Insets are always written as four px values so Framer can interpolate them. */
function inset(vertical: number, horizontal: number, radius: number) {
  return `inset(${vertical}px ${horizontal}px ${vertical}px ${horizontal}px round ${radius}px)`;
}

/** Room for the shadow, which clip-path would otherwise cut off. */
const OPEN_CLIP = inset(-48, -48, 32);

/**
 * The navigation at the top of every page. Real links in the server HTML, so
 * it works before JavaScript and crawlers read it as the site's main menu.
 */
export function GlassPill({
  docked,
  tucked,
  expanded,
  onToggle,
  onNavigate,
  targetRef,
  quickMenuRef,
}: {
  docked: boolean;
  /** Sideways phones only: slid off the top while the reader scrolls down. */
  tucked: boolean;
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
  /** The floating trigger: where the pill flies to when the reader scrolls. */
  targetRef: RefObject<HTMLButtonElement | null>;
  /** Set while the quick menu is standing in for the full-screen one. */
  quickMenuRef: RefObject<HTMLElement | null> | null;
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { covered } = useTransition();
  const slotRef = useRef<HTMLDivElement>(null);
  const flight = useAnimationControls();
  const wasDocked = useRef(true);

  useEffect(() => {
    if (wasDocked.current === docked) return;
    wasDocked.current = docked;

    const slot = slotRef.current;
    const target = targetRef.current;

    if (reduce || !slot || !target) {
      // Nothing travels: one control fades out where the other fades in.
      flight.set({ x: 0, y: 0, clipPath: OPEN_CLIP });
      void flight.start({ opacity: docked ? 1 : 0, transition: { duration: 0.2 } });
      return;
    }

    if (docked) {
      flight.set({ opacity: 1 });
      void flight.start({
        x: 0,
        y: 0,
        clipPath: OPEN_CLIP,
        transition: { duration: PILL_FLIGHT_SECONDS, ease: EASING.snap },
      });
      return;
    }

    // Measured from the slot, which never moves, and the trigger, which is
    // already sitting (transparent) at the reader's saved position.
    const from = slot.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    void flight.start({
      x: to.left + to.width / 2 - (from.left + from.width / 2),
      y: to.top + to.height / 2 - (from.top + from.height / 2),
      clipPath: inset(
        Math.max(0, (from.height - BUTTON_SIZE) / 2),
        Math.max(0, (from.width - BUTTON_SIZE) / 2),
        12,
      ),
      opacity: 0,
      transition: {
        duration: PILL_FLIGHT_SECONDS,
        ease: EASING.redox,
        // Shrinks to the mark first, then travels as the mark.
        clipPath: { duration: PILL_FLIGHT_SECONDS * 0.6, ease: EASING.snap },
        opacity: { duration: 0.12, delay: PILL_FLIGHT_SECONDS - 0.06 },
      },
    });
  }, [docked, flight, reduce, targetRef]);

  const contentClass = clsx(
    "transition-opacity duration-200",
    docked ? "opacity-100 delay-200" : "opacity-0",
  );

  return (
    <header
      className={clsx(
        "group pointer-events-none fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-[45] flex justify-center px-4 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-opacity",
        covered && "opacity-0",
        // Keyboard focus brings it back, so a link is never focused off screen.
        tucked && "-translate-y-[calc(100%+3rem)] has-[:focus-visible]:translate-y-0",
      )}
    >
      <div ref={slotRef} className="w-full max-w-sm md:w-auto md:max-w-none">
        <m.nav
          aria-label="Main navigation"
          inert={!docked}
          // Written out so the first flight has a start value to animate from.
          initial={{ x: 0, y: 0, opacity: 1, clipPath: OPEN_CLIP }}
          animate={flight}
          className={clsx(
            "glass relative flex items-center rounded-full border border-edge-visible p-1.5",
            docked && "pointer-events-auto",
          )}
        >
          {/* Takes over as the links fade: what the pill shrinks down to. */}
          <span
            aria-hidden="true"
            className={clsx(
              "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-150",
              docked ? "opacity-0" : "opacity-100",
            )}
          >
            <Logo size={26} />
          </span>

          <div className={clsx("flex w-full items-center gap-1", contentClass)}>
            <BackLink onNavigate={onNavigate} />

            <TransitionLink
              href="/"
              label="Home"
              onNavigate={onNavigate}
              aria-label={`${SITE.name} home`}
              className="flex h-11 shrink-0 items-center gap-1.5 rounded-full ps-2 pe-3 transition-colors hover:bg-content-primary/10"
            >
              <Logo size={28} />
              <span className="font-display text-sm font-bold tracking-tight text-content-primary md:hidden lg:inline">
                {SITE.name}
              </span>
            </TransitionLink>

            <ul className="hidden items-center md:flex">
              {NAV_ITEMS.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                const contact = item.href === "/contact";
                return (
                  <li key={item.href} className={contact ? "ms-2" : undefined}>
                    <TransitionLink
                      href={item.href}
                      label={item.label}
                      onNavigate={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={clsx(
                        "flex h-11 items-center rounded-full px-4 font-body text-sm font-medium whitespace-nowrap transition-colors",
                        contact
                          ? "bg-amber-400 font-semibold text-surface-void hover:bg-amber-300"
                          : active
                            ? "bg-content-primary/10 text-amber-400"
                            : "text-content-primary hover:bg-content-primary/10",
                      )}
                    >
                      {contact ? CTA_LABEL : item.label}
                    </TransitionLink>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              // The browser runs the quick menu itself, aria-expanded included.
              {...(quickMenuRef
                ? { popoverTarget: QUICK_MENU_ID }
                : { onClick: onToggle, "aria-expanded": expanded })}
              className="ms-auto flex h-11 items-center gap-2 rounded-full bg-content-primary/10 px-4 font-body text-sm font-semibold text-content-primary md:hidden"
            >
              {/* Both are here so CSS can swap them without JavaScript. */}
              <span
                className={clsx(
                  "items-center gap-2",
                  expanded ? "hidden" : "flex group-has-[:popover-open]:hidden",
                )}
              >
                Menu
                <Menu size={16} aria-hidden="true" />
              </span>
              <span
                className={clsx(
                  "items-center gap-2",
                  expanded ? "flex" : "hidden group-has-[:popover-open]:flex",
                )}
              >
                Close
                <X size={16} aria-hidden="true" />
              </span>
            </button>
          </div>
        </m.nav>
      </div>
      {quickMenuRef && <QuickMenu ref={quickMenuRef} />}
    </header>
  );
}
