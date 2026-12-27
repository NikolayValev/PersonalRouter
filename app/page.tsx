import Link from "next/link"
import { EmailButton } from "@/components/email-button"
import { FeaturedProject } from "@/components/featured-project"
import { ProjectList } from "@/components/project-list"
import { PageShell } from "@/components/site-header"
import { activeProjects, otherProjects } from "@/lib/projects"

export default function HomePage() {
  return (
    <PageShell current="/">
      <section className="flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-14 md:pt-6">
        <h1 className="font-display text-[3.5rem] uppercase leading-[0.95] tracking-[-0.03em] sm:text-7xl md:text-[5.5rem]">
          Nikolay
          <br />
          Valev
        </h1>
        <div className="flex max-w-md flex-col gap-5">
          <p className="text-[1.0625rem] leading-relaxed md:text-lg">
            Software engineer in the New York area. I work on the frontend at Medscape and build my own projects on
            the side, most of which are live below.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/resume" className="wb-btn wb-btn-accent">
              Resume
            </Link>
            <EmailButton />
          </div>
        </div>
      </section>

      {activeProjects.length > 0 && (
        <section id="work" aria-labelledby="building-now" className="scroll-mt-6">
          <h2 id="building-now" className="font-display pb-4 text-[1.375rem] uppercase md:text-[1.75rem]">
            Building now
          </h2>
          <div className="grid gap-6 md:grid-cols-[1.35fr_1fr] md:gap-7">
            {activeProjects.map((project) => (
              <FeaturedProject key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      <section aria-label="All other projects" className="mt-14 md:mt-16">
        <ProjectList projects={otherProjects} />
      </section>
    </PageShell>
  )
}
