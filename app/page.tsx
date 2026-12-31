import Link from "next/link";
import { FeaturedProject } from "@/components/featured-project";
import { ProjectList } from "@/components/project-list";
import { PageShell } from "@/components/site-header";
import { featuredProjects, otherProjects } from "@/lib/projects";

export default function HomePage() {
  return (
    <PageShell current="/">
      <section className="pb-12 pt-4 md:pb-16 md:pt-8">
        <h1 className="sr-only">Nikolay Valev</h1>
        <p className="max-w-3xl text-[1.5rem] font-medium leading-snug tracking-[-0.01em] md:text-[2rem]">
          Software engineer in the New York area. I work on the frontend at
          Medscape and build my own projects on the side, most of which are live
          below.
        </p>
      </section>

      {featuredProjects.length > 0 && (
        <section id="work" aria-labelledby="featured" className="scroll-mt-6">
          <h2 id="featured" className="font-label pb-4">
            Featured
          </h2>
          <div className="grid gap-6 md:grid-cols-[1.35fr_1fr] md:gap-7">
            {featuredProjects.map((project) => (
              <FeaturedProject key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="more" className="mt-14 md:mt-16">
        <div className="flex items-baseline justify-between gap-4 pb-4">
          <h2 id="more" className="font-label">
            More projects
          </h2>
          <Link href="/work" className="wb-link text-sm font-medium">
            All work →
          </Link>
        </div>
        <ProjectList projects={otherProjects} />
      </section>
    </PageShell>
  );
}
