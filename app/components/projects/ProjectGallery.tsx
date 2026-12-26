"use client";

import type { Project } from "@/app/data/projects";
import { ProjectCard } from "@/app/components/projects/ProjectCard";
import { Reveal } from "@/app/components/shared/Reveal";

/** The full gallery listing — evenly spaced, each card revealed as it arrives. */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <ul className="flex flex-col gap-8 md:gap-10">
      {projects.map((project, index) => (
        <Reveal as="li" key={project.slug}>
          {/* A definite height, not min-height: the card's `h-full` image pane
              needs a resolvable parent height or it collapses to zero. Taller
              on mobile, where the card stacks instead of splitting in two. */}
          <div className="h-[40rem] md:h-[30rem]">
            <ProjectCard project={project} priority={index === 0} />
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
