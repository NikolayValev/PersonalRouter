import Link from "next/link"
import { TrackedProjectLink } from "@/components/tracked-project-link"
import { liveLabel, TYPE_LABELS, type Project } from "@/lib/projects"

/** Phone screenshots sit side by side on a dark strip; anything else is one cropped image. */
function Media({ project }: { project: Project }) {
  const portrait = project.imageOrientation === "portrait" && (project.screenshots?.length ?? 0) > 0

  if (portrait) {
    return (
      <div className="flex h-[220px] items-center justify-center gap-2.5 overflow-hidden bg-[#1b1712] md:h-[300px]">
        {project.screenshots!.slice(0, 3).map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" className="block h-[88%] w-auto" loading="lazy" />
        ))}
      </div>
    )
  }

  const src = project.cover ?? project.cardImage
  if (!src) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className="block h-[220px] w-full object-cover object-top md:h-[300px]" loading="lazy" />
  )
}

export function FeaturedProject({ project }: { project: Project }) {
  const href = `/projects/${project.slug}`

  return (
    <article className="wb-box flex flex-col">
      <Link href={href} tabIndex={-1} aria-hidden className="block border-b-2 border-border">
        <Media project={project} />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5 md:p-6">
        <div className="flex items-center gap-2">
          {project.active && <span className="wb-chip wb-chip-accent">Active</span>}
          <span className="wb-chip">{TYPE_LABELS[project.type]}</span>
          {project.sourceUrl && (
            <TrackedProjectLink
              href={project.sourceUrl}
              project={project.slug}
              destination="source"
              className="-my-2 ml-auto inline-flex min-h-11 items-center text-[0.9375rem] font-medium hover:underline hover:underline-offset-4"
            >
              Source ↗
            </TrackedProjectLink>
          )}
        </div>
        <h3 className="font-display text-[1.75rem] leading-[1.05] md:text-[2rem]">
          <Link href={href} className="hover:underline hover:underline-offset-4">
            {project.name}
          </Link>
        </h3>
        <p className="text-base leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap">
          {project.liveUrl && (
            <TrackedProjectLink href={project.liveUrl} project={project.slug} destination="live" className="wb-btn wb-btn-ink">
              {liveLabel(project)} ↗
            </TrackedProjectLink>
          )}
          <Link href={href} className="wb-btn">
            How it works
          </Link>
        </div>
      </div>
    </article>
  )
}
