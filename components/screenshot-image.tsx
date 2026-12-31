import type { Screenshot } from "@/lib/projects"

/**
 * A screenshot. An animated one is swapped for a still when the visitor asks
 * for reduced motion. The files are already sized and compressed, so they are
 * served as they are.
 */
export function ScreenshotImage({
  shot,
  alt = shot.alt,
  className,
  eager = false,
}: {
  shot: Screenshot
  /** Pass "" where the text beside it already says what this is. */
  alt?: string
  className?: string
  eager?: boolean
}) {
  return (
    <picture className="contents">
      {shot.still && <source media="(prefers-reduced-motion: reduce)" srcSet={shot.still} />}
      <img src={shot.src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} />
    </picture>
  )
}
