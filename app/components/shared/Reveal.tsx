"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { revealVariants, staggerChild, staggerParent } from "@/app/lib/motion";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

/**
 * Fires once an element's top edge is a little way into the viewport, however
 * tall the element is. It used to wait for 20% of the element's own area, and
 * a long list (the project gallery) can never show that much of itself on a
 * laptop: /work loaded blank until the reader scrolled.
 */
const VIEWPORT = { once: true, amount: "some", margin: "0px 0px -5% 0px" } as const;

/**
 * Section entrance: 0.8s, fired as the section enters the viewport (Section 11.4).
 * The children are always in the server-rendered HTML — Framer Motion only
 * animates them, so the text stays indexable (Section 14.1).
 */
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
  const reduce = useReducedMotion();
  const Component = m[as];

  return (
    <Component
      className={className}
      variants={revealVariants(reduce)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

/** Staggers its direct <RevealItem> children as the group enters the viewport. */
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
  const reduce = useReducedMotion();
  const Component = m[as];

  return (
    <Component
      className={className}
      variants={staggerParent(reduce ? 0 : stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const Component = m[as];

  return (
    <Component className={className} variants={staggerChild(reduce)}>
      {children}
    </Component>
  );
}
