"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/design-system/components/Button";
import { ProjectThumb } from "@/components/project-thumb";
import { PROJECT_FILTERS, TYPE_LABELS, type Project } from "@/lib/projects";

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("all");

  const matches = (filterId: string) => {
    const filter = PROJECT_FILTERS.find((f) => f.id === filterId);
    return filter?.types
      ? projects.filter((p) => filter.types!.includes(p.type))
      : projects;
  };
  const filters = PROJECT_FILTERS.filter((f) => matches(f.id).length > 0);
  const visible = matches(active);

  return (
    <div className="flex flex-col gap-6">
      <div
        role="group"
        aria-label="Filter projects"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
      >
        {filters.map((filter) => {
          const on = active === filter.id;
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
              <span className="font-label opacity-70">
                {matches(filter.id).length}
              </span>
            </Button>
          );
        })}
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="group flex h-full flex-col border-2 border-border bg-card transition-shadow duration-150 hover:shadow-[5px_5px_0_var(--ink)] focus-visible:shadow-[5px_5px_0_var(--ink)]"
            >
              <div className="border-b-2 border-border">
                <ProjectThumb project={project} />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold leading-tight group-hover:underline group-hover:underline-offset-4">
                    {project.name}
                  </h2>
                  {project.active && (
                    <span className="wb-chip wb-chip-accent shrink-0">
                      Active
                    </span>
                  )}
                </div>
                <p className="line-clamp-2 text-[0.9375rem] leading-snug text-muted-foreground">
                  {project.description}
                </p>
                <p className="font-label mt-auto pt-2 text-muted-foreground">
                  {TYPE_LABELS[project.type]} · {project.year}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
