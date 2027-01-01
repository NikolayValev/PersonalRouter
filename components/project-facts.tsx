"use client"

import { FactList } from "@nikolayvalev/design-system"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { STATUS_LABELS, TYPE_LABELS, type Project } from "@/lib/projects"

/** Status, type, year, stack and source, beside a project's text. */
export function ProjectFacts({ project }: { project: Project }) {
  return (
    <FactList
      facts={[
        {
          label: "Status",
          value: (
            <span className="flex items-center gap-2.5">
              {STATUS_LABELS[project.status]}
              {project.active && <span className="wb-chip wb-chip-accent">Active</span>}
            </span>
          ),
        },
        { label: "Type", value: TYPE_LABELS[project.type] },
        { label: "Year", value: project.year },
        { label: "Built with", value: project.tags.join(", ") },
        {
          label: "Source",
          value: project.sourceUrl ? (
            <TrackedProjectLink href={project.sourceUrl} project={project.slug} destination="source" className="wb-link">
              GitHub ↗
            </TrackedProjectLink>
          ) : (
            "Private"
          ),
        },
      ]}
    />
  )
}
