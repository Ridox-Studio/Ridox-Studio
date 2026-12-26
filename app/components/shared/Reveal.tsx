"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useHydrated } from "@/app/hooks/useHydrated";

/** Matches the reveal transitions in globals.css. */
const REVEAL_SECONDS = 0.8;

/**
 * Section entrance, fired once the element's top edge is a little way into the
 * viewport (Section 11.4).
 *
 * The server sends everything visible, and only this effect hides anything. A
 * reader on a slow connection can read the page long before the scripts land;
 * it used to stay blank until they did. So on a first load, whatever is
 * already on screen is left alone, and only what is further down gets an
 * entrance. After an in-app navigation the scripts are here, so everything does.
 */
function useReveal(totalSeconds: number) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  // The first render's answer: false means this markup came from the server.
  const [clientMounted] = useState(hydrated);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!clientMounted && node.getBoundingClientRect().top < window.innerHeight) return;

    let timer = 0;
    node.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        node.dataset.reveal = "shown";
        // Hands the element's own hover transitions back once it has arrived.
        timer = window.setTimeout(() => delete node.dataset.reveal, totalSeconds * 1000 + 100);
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      delete node.dataset.reveal;
    };
  }, [clientMounted, totalSeconds]);

  return ref;
}

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}) {
  const ref = useReveal(delay + REVEAL_SECONDS);
  // One element type for the ref; every option is a plain HTMLElement.
  const Component = as as "div";

  return (
    <Component
      ref={ref}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </Component>
  );
}

/** Staggers its <RevealItem> children as the group enters the viewport. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol";
}) {
  // The stylesheet counts the first eight items; later ones arrive with the eighth.
  const ref = useReveal(stagger * 8 + REVEAL_SECONDS);
  const Component = as as "div";

  return (
    <Component
      ref={ref}
      className={className}
      data-reveal-group=""
      style={{ "--reveal-stagger": `${stagger}s` } as CSSProperties}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as: Component = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Component className={className} data-reveal-item="">
      {children}
    </Component>
  );
}
