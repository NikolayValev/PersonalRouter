import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site-header"
import { projects, TYPE_LABELS } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Engineering | Nikolay Valev",
  description: "How each project is built.",
}

const annotatedProjects = projects.filter((project) => project.engineerNote)

export default function EngineersPage() {
  return (
    <PageShell current="/engineering">
      <h1 className="font-display text-[clamp(2.75rem,8vw,5.5rem)] uppercase leading-[0.95] tracking-[-0.03em]">
        Engineering
      </h1>

      <div className="mt-10 border-b-2 border-border md:mt-14">
        {annotatedProjects.map((project) => (
          <article key={project.slug} className="border-t-2 border-border py-8 md:grid md:grid-cols-[14rem_1fr] md:gap-10">
            <div>
              <h2 className="font-display text-xl leading-tight md:text-2xl">
                <Link href={`/projects/${project.slug}`} className="hover:underline hover:underline-offset-4">
                  {project.name}
                </Link>
              </h2>
              <p className="font-label mt-1.5">
                {TYPE_LABELS[project.type]}
              </p>
              <div className="mt-3 flex gap-4 text-sm font-medium">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="wb-link">
                    Live ↗
                  </a>
                )}
                {project.sourceUrl && (
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="wb-link">
                    Source ↗
                  </a>
                )}
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-base leading-relaxed md:text-[1.0625rem]">{project.engineerNote}</p>
              <p className="font-label mt-4 text-muted-foreground">{project.tags.join(" · ")}</p>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  )
}
