import { ScreenshotImage } from "@/components/screenshot-image"
import type { Project } from "@/lib/projects"

/**
 * Fills its box with the project's first screenshot. Phone screenshots stand
 * in a pair and run off the bottom edge. A project with nothing to show
 * says what it does instead of borrowing an image.
 */
export function ProjectThumb({ project, eager }: { project: Project; eager?: boolean }) {
  const [first] = project.screenshots

  if (!first) {
    return (
      <div className="flex size-full items-center justify-center bg-muted px-4">
        <p className="font-label text-center text-muted-foreground">Ticket → change → pull request</p>
      </div>
    )
  }

  if (project.phone) {
    return (
      <div className="grid size-full grid-cols-2 gap-[6%] overflow-hidden bg-muted px-[13%] pt-[6%]">
        {project.screenshots.slice(0, 2).map((shot) => (
          <ScreenshotImage
            key={shot.src}
            shot={shot}
            alt=""
            eager={eager}
            className="block w-full border-2 border-b-0 border-border"
          />
        ))}
      </div>
    )
  }

  const shot = project.thumb ? { src: project.thumb, alt: "" } : first
  return <ScreenshotImage shot={shot} alt="" eager={eager} className="block size-full object-cover object-top" />
}
