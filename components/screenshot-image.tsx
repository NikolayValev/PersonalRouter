"use client"

import { MotionSafeImage } from "@nikolayvalev/design-system"
import type { Screenshot } from "@/lib/projects"

/**
 * A screenshot beside text that already says what it is, so it has no alt text
 * of its own. The files are already sized and compressed, so they are served
 * as they are.
 */
export function ScreenshotImage({
  shot,
  className,
  eager = false,
}: {
  shot: Pick<Screenshot, "src" | "still">
  className?: string
  eager?: boolean
}) {
  return (
    <MotionSafeImage
      src={shot.src}
      still={shot.still}
      alt=""
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  )
}
