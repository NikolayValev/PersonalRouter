import type { Metadata } from "next"
import Link from "next/link"
import { FeaturedProject } from "@/components/featured-project"
import { ProjectList } from "@/components/project-list"
import { PageShell } from "@/components/site-header"
import { featuredProjects, otherProjects } from "@/lib/projects"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <PageShell>
      <section className="pb-12 pt-2 md:pb-16 md:pt-6">
        <h1 className="sr-only">Nikolay Valev</h1>
        <p className="max-w-3xl text-balance text-2xl font-medium leading-snug tracking-[-0.01em] md:text-[2rem]">
          Software engineer in the New York area. I work on the frontend at Medscape and build my own projects on the
          side.
        </p>
      </section>

      <section aria-labelledby="featured">
        <h2 id="featured" className="font-label pb-4">
          Featured
        </h2>
        <div className="grid gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          {featuredProjects.map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="more" className="mt-12 md:mt-16">
        <div className="flex items-center justify-between gap-4 pb-1">
          <h2 id="more" className="font-label">
            More projects
          </h2>
          <Link href="/work" className="wb-link inline-flex min-h-11 items-center font-medium">
            All work
          </Link>
        </div>
        <ProjectList projects={otherProjects} />
      </section>
    </PageShell>
  )
}
