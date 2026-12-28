import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site-header"
import { engineeringThemes } from "@/lib/engineering"
import { getProject, TYPE_LABELS, type Project } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Engineering | Nikolay Valev",
  description: "Ideas I keep coming back to, and the projects where they show up.",
}

const themes = engineeringThemes
  .map((theme) => ({
    ...theme,
    entries: theme.projects
      .map(getProject)
      .filter((project): project is Project => Boolean(project?.engineerNote)),
  }))
  .filter((theme) => theme.entries.length > 0)

export default function EngineeringPage() {
  return (
    <PageShell current="/engineering">
      <header className="flex flex-col gap-6 border-b-2 border-border pb-8 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-10">
        <div className="flex max-w-2xl flex-col gap-4">
          <h1 className="font-display text-[clamp(2.75rem,8vw,5.5rem)] uppercase leading-[0.95] tracking-[-0.03em]">
            Engineering
          </h1>
          <p className="text-lg leading-relaxed">
            Ideas I keep coming back to, and the projects where they show up.
          </p>
        </div>
        <nav aria-label="Themes" className="md:min-w-64">
          <ol className="flex flex-col">
            {themes.map((theme, i) => (
              <li key={theme.id}>
                <a
                  href={`#${theme.id}`}
                  className="grid min-h-11 grid-cols-[2rem_1fr] items-center font-medium hover:underline hover:underline-offset-4"
                >
                  <span className="font-label">{String(i + 1).padStart(2, "0")}</span>
                  {theme.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {themes.map((theme, i) => (
        <section
          key={theme.id}
          id={theme.id}
          aria-labelledby={`${theme.id}-title`}
          className="scroll-mt-6 border-b-2 border-border py-10 last-of-type:border-b-0 last-of-type:pb-0 md:grid md:grid-cols-[18rem_1fr] md:gap-12 md:py-14"
        >
          <div className="md:sticky md:top-6 md:self-start">
            <p className="font-label">{String(i + 1).padStart(2, "0")}</p>
            <h2 id={`${theme.id}-title`} className="font-display mt-2 text-2xl uppercase leading-tight md:text-[1.75rem]">
              {theme.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{theme.summary}</p>
          </div>

          <div className="mt-6 flex flex-col gap-5 md:mt-0">
            {theme.entries.map((project) => (
              <article key={project.slug} className="wb-box p-5 md:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl leading-tight md:text-2xl">
                    <Link href={`/projects/${project.slug}`} className="hover:underline hover:underline-offset-4">
                      {project.name}
                    </Link>
                  </h3>
                  <span className="font-label text-muted-foreground">{TYPE_LABELS[project.type]}</span>
                </div>
                <p className="mt-3 text-base leading-relaxed md:text-[1.0625rem]">{project.engineerNote}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-2 border-border pt-4">
                  <p className="font-label text-muted-foreground">{project.tags.join(" · ")}</p>
                  <div className="flex gap-4 text-sm font-medium">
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
              </article>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  )
}
