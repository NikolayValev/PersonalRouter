import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/site-header"
import { Resume } from "@/components/resume"
import { featuredProjects } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Resume | Nikolay Valev",
  description: "Resume and projects.",
}

export default function ResumePage() {
  return (
    <PageShell current="/resume">
      <Resume />

      <section className="mt-12">
        <h2 className="font-display text-xl uppercase md:text-2xl">Projects</h2>
        <ul className="mt-4 space-y-3">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
              <Link
                href={`/projects/${project.slug}`}
                className="w-56 shrink-0 font-semibold hover:underline hover:underline-offset-4"
              >
                {project.name}
              </Link>
              <span className="text-muted-foreground">{project.description}</span>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
