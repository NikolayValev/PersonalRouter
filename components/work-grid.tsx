"use client"

import { FilterGroup, LinkCard } from "@nikolayvalev/design-system"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ProjectThumb } from "@/components/project-thumb"
import { PROJECT_FILTERS, projects, TYPE_LABELS } from "@/lib/projects"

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
      <FilterGroup
        label="Filter projects"
        options={PROJECT_FILTERS.map((filter) => ({ value: filter.id, label: filter.label }))}
        value={current.id}
        onValueChange={select}
        size="lg"
        className="[&_button]:px-4.5 [&_button]:text-[0.9375rem] [&_button]:font-semibold max-sm:[&_button]:px-3"
      />

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <li key={project.slug}>
            <LinkCard
              className="[--vde-line-height-normal:1.375] sm:[--vde-space-md:1.25rem] [&_p]:text-balance"
              linkAs={Link}
              href={`/projects/${project.slug}`}
              headingAs="h2"
              heading={project.name}
              description={project.summary}
              media={<ProjectThumb project={project} eager={i < 3} />}
              badge={project.active && <span className="wb-chip wb-chip-accent">Active</span>}
              meta={[TYPE_LABELS[project.type], ...project.tags.slice(0, 2)].join(" · ")}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
