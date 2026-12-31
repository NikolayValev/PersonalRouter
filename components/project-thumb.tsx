import type { Project } from "@/lib/projects"

/**
 * A 16:10 thumbnail. Phone screenshots sit side by side on a dark strip,
 * landscape images are cropped from the top, and projects without a UI get a
 * plain typographic panel rather than borrowed imagery.
 */
export function ProjectThumb({ project }: { project: Project }) {
  const portrait = project.imageOrientation === "portrait" && (project.screenshots?.length ?? 0) > 0
  const src = project.cardImage ?? project.cover

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
      {portrait ? (
        <div className="flex h-full items-center justify-center gap-2 bg-[#1b1712]">
          {project.screenshots!.slice(0, 3).map((shot) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={shot} src={shot} alt="" loading="lazy" className="block h-[86%] w-auto" />
          ))}
        </div>
      ) : src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" className="block h-full w-full object-cover object-top" />
      ) : (
        <div className="flex h-full items-center justify-center">
          <span className="font-label text-muted-foreground">No interface · runs headless</span>
        </div>
      )}
    </div>
  )
}
