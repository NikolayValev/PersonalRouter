"use client"

import { LinkList, LinkListItem } from "@nikolayvalev/design-system"
import Link from "next/link"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { liveLabel, TYPE_LABELS, type Project } from "@/lib/projects"

/** One line per project: name, summary, type, and the way in. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    // Lines the rows up with the featured cards above, whose padding is the same.
    <LinkList className="[--vde-line-height-normal:1.375] [--vde-space-xs:0.25rem] max-lg:[--vde-space-lg:1rem] sm:max-lg:[&>li]:px-6 lg:[--vde-space-lg:3rem] lg:[&>li]:px-6 [&_p]:text-balance">
      {projects.map((project) => {
        const outbound = project.liveUrl ?? project.sourceUrl
        return (
          <LinkListItem
            key={project.slug}
            linkAs={Link}
            href={`/projects/${project.slug}`}
            heading={project.name}
            description={project.summary}
            meta={TYPE_LABELS[project.type]}
            badge={project.active && <span className="wb-chip wb-chip-accent">Active</span>}
            action={
              outbound && (
                <TrackedProjectLink
                  href={outbound}
                  project={project.slug}
                  destination={project.liveUrl ? "live" : "source"}
                  label={`${project.liveUrl ? liveLabel(project, true) : "Source code of"} ${project.name}`}
                  className="wb-btn w-25 px-0"
                >
                  {project.liveUrl ? liveLabel(project, true) : "Source"} ↗
                </TrackedProjectLink>
              )
            }
          />
        )
      })}
    </LinkList>
  )
}
