import Link from "next/link"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { liveLabel, TYPE_LABELS, type Project } from "@/lib/projects"

/** One line per project: name, summary, type, and the way in. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="wb-box divide-y-2 divide-border">
      {projects.map((project) => {
        const outbound = project.liveUrl ?? project.sourceUrl
        return (
          <li
            key={project.slug}
            className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-4 py-4 hover:bg-muted sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)_5rem_6.25rem] lg:gap-x-6 lg:py-3"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {/* Stretched link: the whole row opens the project page. */}
              <Link
                href={`/projects/${project.slug}`}
                className="text-lg font-semibold leading-snug after:absolute after:inset-0"
              >
                {project.name}
              </Link>
              {project.active && <span className="wb-chip wb-chip-accent">Active</span>}
            </div>
            <p className="text-balance leading-snug text-muted-foreground max-lg:row-start-2">{project.summary}</p>
            <p className="font-label hidden text-muted-foreground lg:block">{TYPE_LABELS[project.type]}</p>
            {outbound && (
              <TrackedProjectLink
                href={outbound}
                project={project.slug}
                destination={project.liveUrl ? "live" : "source"}
                label={`${project.liveUrl ? liveLabel(project, true) : "Source code of"} ${project.name}`}
                className="wb-btn z-10 w-25 px-0 max-lg:col-start-2 max-lg:row-span-2 max-lg:row-start-1"
              >
                {project.liveUrl ? liveLabel(project, true) : "Source"} ↗
              </TrackedProjectLink>
            )}
          </li>
        )
      })}
    </ul>
  )
}
