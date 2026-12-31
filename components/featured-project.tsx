import Link from "next/link"
import { ScreenshotImage } from "@/components/screenshot-image"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { liveLabel, TYPE_LABELS, type Project } from "@/lib/projects"

export function FeaturedProject({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`

  return (
    <article className="wb-box flex flex-col">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[28/15] border-b-2 border-border lg:aspect-auto lg:h-65 xl:h-75">
        <ScreenshotImage
          shot={project.screenshots[0]}
          alt=""
          eager
          className="absolute inset-0 block size-full object-cover object-top"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex items-center gap-2">
          {project.active && <span className="wb-chip wb-chip-accent">Active</span>}
          <span className="wb-chip">{TYPE_LABELS[project.type]}</span>
        </div>
        <h3 className="font-display mt-4 text-[1.75rem] leading-none md:text-[2rem]">
          <Link href={href} className="hover:underline hover:underline-offset-4">
            {project.name}
          </Link>
        </h3>
        <p className="mb-6 mt-3 text-pretty leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-auto grid grid-cols-2 gap-3 sm:flex">
          {project.liveUrl && (
            <TrackedProjectLink href={project.liveUrl} project={project.slug} destination="live" className="wb-btn wb-btn-ink max-sm:px-2">
              {liveLabel(project)} ↗
            </TrackedProjectLink>
          )}
          <Link href={href} className="wb-btn max-sm:px-2">
            How it works
          </Link>
        </div>
      </div>
    </article>
  )
}
