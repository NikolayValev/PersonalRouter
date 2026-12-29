import Link from "next/link"
import { EmailButton } from "@/components/email-button"
import { FeaturedProject } from "@/components/featured-project"
import { ProjectList } from "@/components/project-list"
import { PageShell } from "@/components/site-header"
import { featuredProjects, otherProjects } from "@/lib/projects"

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

      {featuredProjects.length > 0 && (
        <section id="work" aria-labelledby="featured" className="scroll-mt-6">
          <h2 id="featured" className="font-display pb-4 text-[1.375rem] uppercase md:text-[1.75rem]">
            Featured
          </h2>
          <div className="grid gap-6 md:grid-cols-[1.35fr_1fr] md:gap-7">
            {featuredProjects.map((project) => (
              <FeaturedProject key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      <section
        aria-labelledby="visions"
        className="wb-box mt-6 grid md:mt-7 md:grid-cols-[minmax(0,1.6fr)_1fr]"
      >
        <a
          href="https://designsystem.nikolayvalev.com/"
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden
          className="block border-b-2 border-border md:border-b-0 md:border-r-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/design-system/visions-grid.jpg"
            alt=""
            width={1600}
            height={1154}
            loading="lazy"
            className="block h-auto w-full"
          />
        </a>
        <div className="flex flex-col justify-center gap-4 p-5 md:p-8">
          <p className="font-label">Design System</p>
          <h2 id="visions" className="font-display text-[1.5rem] uppercase leading-[1.05] md:text-[2rem]">
            13 visions, one codebase
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Every vision of the design system, each shown half in light mode and half in dark. Components only read
            the vision&apos;s CSS variables, so all of these screens are the same code.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="https://designsystem.nikolayvalev.com/playground"
              target="_blank"
              rel="noreferrer"
              className="wb-btn wb-btn-ink"
            >
              Try the playground ↗
            </a>
            <Link href="/projects/design-system" className="wb-btn">
              How it works
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="All other projects" className="mt-14 md:mt-16">
        <ProjectList projects={otherProjects} />
      </section>
    </PageShell>
  )
}
