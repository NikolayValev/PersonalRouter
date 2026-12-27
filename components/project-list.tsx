"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/design-system/components/Button"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { liveLabel, TYPE_LABELS, type Project, type ProjectType } from "@/lib/projects"

const FILTERS: { id: string; label: string; types?: ProjectType[] }[] = [
  { id: "all", label: "All" },
  { id: "games", label: "Games", types: ["game"] },
  { id: "apps", label: "Apps", types: ["app"] },
  { id: "tools", label: "Tools", types: ["library", "tool", "finance"] },
]

const STACK_TAGS = 2

export function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("all")

  const matches = (filterId: string) => {
    const filter = FILTERS.find((f) => f.id === filterId)
    return filter?.types ? projects.filter((p) => filter.types!.includes(p.type)) : projects
  }
  const filters = FILTERS.filter((f) => matches(f.id).length > 0)
  const visible = matches(active)

  return (
    <div>
      <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-[1.375rem] uppercase md:text-[1.75rem]">Everything else</h2>
        <div role="group" aria-label="Filter projects" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {filters.map((filter) => {
            const on = active === filter.id
            return (
              <Button
                key={filter.id}
                type="button"
                size="md"
                variant={on ? "default" : "outline"}
                aria-pressed={on}
                onClick={() => setActive(filter.id)}
                className={`h-11 shrink-0 gap-2 ${on ? "" : "bg-card"}`}
              >
                {filter.label}
                <span className="font-label opacity-70">{matches(filter.id).length}</span>
              </Button>
            )
          })}
        </div>
      </div>

      <ul className="wb-box">
        {visible.map((project, i) => (
          <li
            key={project.slug}
            className={`relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3.5 hover:bg-muted md:grid-cols-[15rem_1fr_11rem_7rem] md:gap-6 md:px-5 md:py-4 ${
              i > 0 ? "border-t-2 border-border" : ""
            }`}
          >
            <div className="flex flex-col gap-0.5">
              {/* Stretched link: the whole row opens the project page. */}
              <Link href={`/projects/${project.slug}`} className="text-base font-semibold after:absolute after:inset-0 md:text-lg">
                {project.name}
              </Link>
              <span className="flex items-center gap-2">
                <span className="font-label md:hidden">{TYPE_LABELS[project.type]}</span>
                {project.active && <span className="wb-chip wb-chip-accent">Active</span>}
              </span>
            </div>
            <p className="hidden text-[0.9375rem] leading-snug text-muted-foreground [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden md:[display:-webkit-box]">
              {project.description}
            </p>
            <p className="font-label hidden leading-normal text-muted-foreground md:block">
              {TYPE_LABELS[project.type]}
              <br />
              {project.tags.slice(0, STACK_TAGS).join(" · ")}
            </p>
            <div className="relative z-10 justify-self-end">
              {project.liveUrl ? (
                <TrackedProjectLink
                  href={project.liveUrl}
                  project={project.slug}
                  destination="live"
                  className="wb-btn min-h-10 px-3.5 text-sm"
                >
                  {liveLabel(project, true)} ↗
                </TrackedProjectLink>
              ) : (
                <span aria-hidden className="font-label text-muted-foreground">
                  →
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
