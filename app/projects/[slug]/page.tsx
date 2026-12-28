import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Gallery } from "@/components/gallery"
import { PageShell } from "@/components/site-header"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { adjacentProjects, getProject, liveLabel, projects, STATUS_LABELS, TYPE_LABELS } from "@/lib/projects"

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
    title: `${project.name} | Nikolay Valev`,
    description: project.description,
  }
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-xl uppercase md:text-2xl">{children}</h2>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const portrait = project.imageOrientation === "portrait"
  const images = project.screenshots?.length ? project.screenshots : project.cover ? [project.cover] : []
  const { previous, next } = adjacentProjects(project.slug)

  const facts: { label: string; value: React.ReactNode }[] = [
    {
      label: "Status",
      value: (
        <span className="inline-flex items-center gap-2">
          {project.active && <span className="wb-chip wb-chip-accent">Active</span>}
          {STATUS_LABELS[project.status]}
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
        "Not public"
      ),
    },
  ]

  return (
    <PageShell current="/">
      <nav aria-label="Breadcrumb" className="font-label">
        <Link href="/#work" className="hover:underline hover:underline-offset-4">
          Work
        </Link>{" "}
        / <span aria-current="page">{project.name}</span>
      </nav>

      <section className="flex flex-col gap-8 pb-10 pt-6 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-12">
        <div className="flex max-w-3xl flex-col gap-4">
          <h1 className="font-display break-words text-[clamp(2.75rem,8vw,6rem)] uppercase leading-[0.95] tracking-[-0.03em]">
            {project.name}
          </h1>
          <p className="text-lg leading-relaxed md:text-xl">{project.description}</p>
        </div>
        {(project.liveUrl || project.sourceUrl) && (
          <div className="flex shrink-0 flex-col gap-3 md:min-w-72">
            {project.liveUrl ? (
              <>
                <TrackedProjectLink
                  href={project.liveUrl}
                  project={project.slug}
                  destination="live"
                  className="wb-btn wb-btn-accent wb-btn-lg"
                >
                  {liveLabel(project)} ↗
                </TrackedProjectLink>
                <span className="font-label text-center text-muted-foreground">{new URL(project.liveUrl).host}</span>
              </>
            ) : (
              <TrackedProjectLink
                href={project.sourceUrl!}
                project={project.slug}
                destination="source"
                className="wb-btn wb-btn-accent wb-btn-lg"
              >
                Source on GitHub ↗
              </TrackedProjectLink>
            )}
          </div>
        )}
      </section>

      {images.length > 0 && <Gallery name={project.name} images={images} portrait={portrait} />}

      <div className="grid gap-10 pt-10 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-16 md:pt-16">
        <div className="flex flex-col gap-10">
          {project.overview && (
            <section className="flex flex-col gap-3.5">
              <SectionHeading>Overview</SectionHeading>
              <p className="text-[1.0625rem] leading-relaxed">{project.overview}</p>
            </section>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <section className="flex flex-col gap-3.5">
              <SectionHeading>Highlights</SectionHeading>
              <ol className="border-b-2 border-border">
                {project.highlights.map((highlight, i) => (
                  <li key={highlight} className="grid grid-cols-[2.25rem_1fr] gap-2 border-t-2 border-border py-3 leading-relaxed">
                    <span className="font-label pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.engineerNote && (
            <section className="flex flex-col gap-3.5">
              <SectionHeading>How it&apos;s built</SectionHeading>
              <p className="text-[1.0625rem] leading-relaxed">{project.engineerNote}</p>
            </section>
          )}
        </div>

        <aside aria-label="Project facts" className="wb-box order-first self-start px-5 py-2 md:sticky md:top-6 md:order-none">
          <dl>
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`flex justify-between gap-4 py-3 ${i > 0 ? "border-t-2 border-border" : ""}`}
              >
                <dt className="font-label pt-0.5">{fact.label}</dt>
                <dd className="text-right font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <nav aria-label="More projects" className="wb-box mt-16 grid grid-cols-2 md:mt-20">
        <Link href={`/projects/${previous.slug}`} className="flex flex-col gap-1.5 border-r-2 border-border p-4 hover:bg-muted md:p-6">
          <span className="font-label">← Previous</span>
          <span className="font-display text-lg leading-tight md:text-2xl">{previous.name}</span>
        </Link>
        <Link href={`/projects/${next.slug}`} className="flex flex-col items-end gap-1.5 p-4 text-right hover:bg-muted md:p-6">
          <span className="font-label">Next →</span>
          <span className="font-display text-lg leading-tight md:text-2xl">{next.name}</span>
        </Link>
      </nav>
    </PageShell>
  )
}
