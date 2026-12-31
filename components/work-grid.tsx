"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ProjectThumb } from "@/components/project-thumb"
import { PROJECT_FILTERS, projects, TYPE_LABELS, type Project } from "@/lib/projects"

/** The filter lives in the URL (?type=games), so a filtered list can be shared. */
export function FilteredWork() {
  const active = useSearchParams().get("type")
  return <Work active={active} />
}

/** Also rendered on its own as the static fallback, before the URL is known. */
export function Work({ active }: { active: string | null }) {
  const current = PROJECT_FILTERS.find((filter) => filter.id === active) ?? PROJECT_FILTERS[0]
  const visible = projects.filter((project) => !current.types || current.types.includes(project.type))

  // Next keeps useSearchParams in step with replaceState.
  const select = (id: string) => window.history.replaceState(null, "", id === "all" ? "/work" : `/work?type=${id}`)

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 sm:gap-3">
        {PROJECT_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={filter === current}
            onClick={() => select(filter.id)}
            className={`wb-btn max-sm:px-3 ${filter === current ? "wb-btn-accent" : ""}`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <WorkCard key={project.slug} project={project} eager={i < 3} />
        ))}
      </ul>
    </div>
  )
}

function WorkCard({ project, eager }: { project: Project; eager: boolean }) {
  return (
    <li className="group relative flex flex-col border-2 border-border bg-card transition-shadow duration-150 focus-within:shadow-[5px_5px_0_var(--ink)] hover:shadow-[5px_5px_0_var(--ink)] motion-reduce:transition-none">
      <div className="relative aspect-[16/10] border-b-2 border-border">
        <div className="absolute inset-0 overflow-hidden">
          <ProjectThumb project={project} eager={eager} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <div className="flex min-h-6 items-center justify-between gap-3">
          <h2 className="text-lg font-semibold leading-tight">
            {/* Stretched link: the whole card opens the project page. */}
            <Link
              href={`/projects/${project.slug}`}
              className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {project.name}
            </Link>
          </h2>
          {project.active && <span className="wb-chip wb-chip-accent shrink-0">Active</span>}
        </div>
        <p className="text-balance leading-snug text-muted-foreground">{project.summary}</p>
        <p className="font-label mt-auto pt-3 text-muted-foreground">
          {[TYPE_LABELS[project.type], ...project.tags.slice(0, 2)].join(" · ")}
        </p>
      </div>
    </li>
  )
}
