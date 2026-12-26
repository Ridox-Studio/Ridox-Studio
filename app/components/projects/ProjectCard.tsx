"use client";

import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { getProjectHref, type Project } from "@/app/data/projects";
import { CursorSpotlight } from "@/app/components/shared/CursorSpotlight";
import { ProjectImage } from "@/app/components/shared/ProjectImage";
import { TransitionLink } from "@/app/components/transitions/TransitionLink";
import { useSpotlight } from "@/app/hooks/useMousePosition";

const STATUS_LABEL: Record<NonNullable<Project["status"]>, string> = {
  live: "Live",
  beta: "Beta",
  "in-development": "In development",
  "open-source": "Open source",
  archived: "Archived",
};

/** The rest are listed in full on the deep dive. */
const MAX_TECH_PILLS = 5;

const CATEGORY_LABEL: Record<Project["category"], string> = {
  client: "Client work",
  consulting: "Consulting",
  studio: "Studio product",
};

/**
 * A single project surface. Client work carries the amber accent, studio
 * products the indigo one (Section 7.3).
 */
export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const accent = project.category === "studio" ? "indigo" : "amber";
  const ref = useSpotlight<HTMLDivElement>();
  const href = getProjectHref(project);

  // Netcart carries eight technologies; unbounded, the pills wrap into four
  // rows on a phone and push the call to action out of a fixed-height card.
  const visibleTech = project.techStack.slice(0, MAX_TECH_PILLS);
  const hiddenTechCount = project.techStack.length - visibleTech.length;

  return (
    <article
      ref={ref}
      className={clsx(
        "group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-surface-card",
        accent === "amber" ? "border-amber-400/30" : "border-indigo-300/30",
      )}
    >
      <CursorSpotlight accent={accent} />

      <div className="relative flex h-full flex-col md:flex-row">
        {/* Visual — full-bleed on top for mobile, one half on desktop. Capped
            on mobile: the card is a fixed height, so every pixel the image
            takes is a pixel the call to action loses. */}
        <div className="group/cover relative aspect-[2/1] max-h-44 w-full shrink-0 overflow-hidden bg-surface-void md:aspect-auto md:max-h-none md:h-full md:w-1/2">
          <ProjectImage
            src={project.coverImage}
            alt={`${project.title} — ${project.subtitle}`}
            title={project.title}
            accent={accent}
            priority={priority}
            sizes="(max-width: 48rem) 100vw, 50vw"
          />
          {/* Eases off while the image itself is hovered, as on FounderCard. */}
          <div
            aria-hidden="true"
            className={clsx(
              "absolute inset-0 bg-linear-to-tr from-surface-void/80 transition-opacity duration-500 group-hover/cover:opacity-30 motion-reduce:transition-none",
              accent === "amber" ? "to-amber-ghost" : "to-indigo-ghost",
            )}
          />
        </div>

        {/* Details. min-h-0 lets this box be measured against the card's
            height rather than its own content, so the overflow shows up as a
            clamped line of text instead of a clipped button. */}
        <div className="relative flex min-h-0 flex-1 flex-col justify-between gap-6 p-6 md:p-10">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={clsx(
                  "type-overline font-mono",
                  accent === "amber" ? "text-amber-400" : "text-indigo-300",
                )}
              >
                {CATEGORY_LABEL[project.category]}
              </span>
              <span className="type-overline font-mono text-content-tertiary">
                {project.year}
              </span>
              {project.status && (
                <span className="type-overline rounded-full border border-edge-subtle px-2 py-1 font-mono text-content-secondary">
                  {STATUS_LABEL[project.status]}
                </span>
              )}
            </div>

            <h3 className="type-card font-display text-content-primary">
              {project.title}
            </h3>
            <p
              className={clsx(
                "type-body line-clamp-2 font-medium",
                accent === "amber" ? "text-amber-300" : "text-indigo-200",
              )}
            >
              {project.subtitle}
            </p>
            {/* Clamped: the full text lives on the deep dive. A card that
                overflows its fixed height loses its call to action. */}
            <p className="type-body line-clamp-2 max-w-prose text-content-secondary sm:line-clamp-3 md:line-clamp-4">
              {project.description}
            </p>
          </div>

          {/* shrink-0 keeps this block at its natural size — it must never be
              the thing that gets compressed away. */}
          <div className="flex shrink-0 flex-col gap-5">
            <ul className="flex flex-wrap gap-2">
              {visibleTech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-edge-subtle px-2 py-1 font-body text-xs text-content-secondary md:px-3"
                >
                  {tech}
                </li>
              ))}
              {hiddenTechCount > 0 && (
                <li className="rounded-full border border-edge-subtle px-2 py-1 font-body text-xs text-content-tertiary md:px-3">
                  +{hiddenTechCount}
                </li>
              )}
            </ul>

            <TransitionLink
              href={href}
              label={project.title}
              className={clsx(
                "inline-flex w-fit items-center gap-2 rounded-full border min-h-11 px-5 py-2.5 font-body text-sm font-semibold transition-colors",
                accent === "amber"
                  ? "border-amber-400/40 text-amber-400 hover:bg-amber-400 hover:text-surface-void"
                  : "border-indigo-300/40 text-indigo-300 hover:bg-indigo-300 hover:text-surface-void",
              )}
            >
              Open case
              <ArrowUpRight size={14} aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </div>
    </article>
  );
}
