import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Bullets } from "@/components/bullets"
import { Gallery } from "@/components/gallery"
import { PageTitle, SectionHeading } from "@/components/headings"
import { PageShell } from "@/components/site-header"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { adjacentProjects, getProject, liveLabel, projects, STATUS_LABELS, TYPE_LABELS, type Project } from "@/lib/projects"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const { previous, next } = adjacentProjects(project.slug)
  const outbound = project.liveUrl ?? project.sourceUrl
  // A single screenshot sits in the text column, where it stays sharp. A set
  // of them gets the full width.
  const single = project.screenshots.length === 1
  const several = project.screenshots.length > 1

  return (
    <PageShell current="/work">
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="flex max-w-3xl flex-col gap-4">
          <PageTitle>{project.name}</PageTitle>
          <p className="text-pretty text-lg leading-relaxed">{project.description}</p>
        </div>
        {outbound && (
          <TrackedProjectLink
            href={outbound}
            project={project.slug}
            destination={project.liveUrl ? "live" : "source"}
            className="wb-btn wb-btn-accent shrink-0 self-start whitespace-nowrap md:self-auto"
          >
            {project.liveUrl ? liveLabel(project) : "Source on GitHub"} ↗
          </TrackedProjectLink>
        )}
      </header>

      {several && (
        <div className="mt-8 md:mt-12">
          <Gallery project={project} />
        </div>
      )}

      <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-x-16 lg:gap-y-12">
        {single && (
          <div>
            <Gallery project={project} />
          </div>
        )}
        <aside
          aria-label="Project facts"
          className={`wb-box self-start px-5 py-2 lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 ${single ? "lg:row-span-2" : ""}`}
        >
          <Facts project={project} />
        </aside>
        <div className="flex flex-col gap-10 lg:col-start-1">
          {project.overview && (
            <section className="flex flex-col gap-4">
              <SectionHeading>Overview</SectionHeading>
              <p className="max-w-[68ch] text-pretty text-[1.0625rem] leading-relaxed">{project.overview}</p>
            </section>
          )}
          {project.highlights && (
            <section className="flex max-w-[68ch] flex-col gap-4">
              <SectionHeading>Highlights</SectionHeading>
              <Bullets items={project.highlights} />
            </section>
          )}
          {project.engineerNote && (
            <section className="flex flex-col gap-4">
              <SectionHeading>How it’s built</SectionHeading>
              <p className="max-w-[68ch] text-pretty text-[1.0625rem] leading-relaxed">{project.engineerNote}</p>
            </section>
          )}
        </div>
      </div>

      <nav aria-label="More projects" className="wb-box mt-16 grid grid-cols-2 divide-x-2 divide-border md:mt-20">
        <Link href={`/projects/${previous.slug}`} className="flex flex-col gap-2 p-4 hover:bg-muted sm:p-6">
          <span className="font-label">← Previous</span>
          <span className="font-display text-lg leading-tight md:text-2xl">{previous.name}</span>
        </Link>
        <Link href={`/projects/${next.slug}`} className="flex flex-col items-end gap-2 p-4 text-right hover:bg-muted sm:p-6">
          <span className="font-label">Next →</span>
          <span className="font-display text-lg leading-tight md:text-2xl">{next.name}</span>
        </Link>
      </nav>
    </PageShell>
  )
}

function Facts({ project }: { project: Project }) {
  const facts: { label: string; value: React.ReactNode }[] = [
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
  ]

  return (
    <dl className="divide-y-2 divide-border">
      {facts.map((fact) => (
        <div key={fact.label} className="grid grid-cols-[5.75rem_minmax(0,1fr)] items-baseline gap-4 py-3">
          <dt className="font-label text-muted-foreground">{fact.label}</dt>
          <dd className="font-medium">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
