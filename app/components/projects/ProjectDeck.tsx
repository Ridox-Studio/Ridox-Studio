"use client";

import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Project } from "@/app/data/projects";
import { ProjectCard } from "@/app/components/projects/ProjectCard";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

/**
 * Section 7.3 — projects are not a grid. Each card pins to the viewport and
 * scales down as the next one slides over it, like flipping through folders.
 *
 * Only where a whole card fits on screen (the `deck` variant). On a phone the
 * fixed height cut the button off, and the next card covered this one before
 * it had been read, so there the cards are a list at their natural height.
 */
export function ProjectDeck({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // Minimal mode / reduced motion — a plain vertical list (Section 12.3).
  if (reduce) {
    return (
      <div className="flex flex-col gap-6 md:gap-8">
        {projects.map((project, index) => (
          <div key={project.slug} className="md:min-h-[32rem]">
            <ProjectCard project={project} priority={index === 0} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={container} className="relative flex flex-col gap-6 deck:gap-0">
      {projects.map((project, index) => (
        <StackedCard
          key={project.slug}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
          priority={index === 0}
        />
      ))}
    </div>
  );
}

function StackedCard({
  project,
  index,
  total,
  progress,
  priority,
}: {
  project: Project;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  priority: boolean;
}) {
  // Each card gives up its slice of scroll to the one arriving after it.
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;

  const scale = useTransform(progress, [start, end], [1, isLast ? 1 : 0.95]);
  const y = useTransform(progress, [start, end], [0, isLast ? 0 : -20]);
  // A scrim drawn ON the card, not opacity applied TO it. Fading the card
  // itself makes it translucent, so the card beneath shows through and the
  // two images blend into a muddy composite — visible on every card except
  // the first (nothing behind it) and the last (never dimmed).
  const scrim = useTransform(progress, [start, end], [0, isLast ? 0 : 0.5]);

  // The slot is a full viewport tall — that is what drives the stacking — but
  // the card is capped so its content is never stretched to fill it.
  return (
    // Offset by the pinned section rail so cards never slide underneath it.
    <div className="deck:sticky deck:top-[var(--rail-h)] deck:flex deck:h-[calc(100svh-var(--rail-h))] deck:items-center deck:py-8">
      <m.div
        // scale/translate only — no layout properties animate (Section 12.1)
        style={{ scale, y, transformOrigin: "top center" }}
        // Framer writes the transform inline, so the list has to override it.
        className="relative w-full flat:transform-none! deck:h-full deck:max-h-[30rem]"
      >
        <ProjectCard project={project} priority={priority} />
        <m.div
          aria-hidden="true"
          style={{ opacity: scrim }}
          // Radius matches the card so the scrim cannot square off its corners.
          className="pointer-events-none absolute inset-0 hidden rounded-2xl bg-surface-void deck:block"
        />
      </m.div>
    </div>
  );
}
