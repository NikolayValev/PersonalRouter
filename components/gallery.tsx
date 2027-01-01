"use client"

import { ImageGallery } from "@nikolayvalev/design-system"
import type { Project } from "@/lib/projects"

/** Shapes the package doesn't have, for screens 16/10 would cut at the sides. */
const RATIOS = { "10/7": "[&_img]:aspect-[10/7]", "28/15": "[&_img]:aspect-[28/15]" }

const labels = {
  previous: "Previous screenshot",
  next: "Next screenshot",
  position: (index: number, total: number) => `Screenshot ${index} of ${total}`,
}

/** A project's screenshots, cropped to one shape. Clicking one shows it whole. */
export function Gallery({ project }: { project: Project }) {
  const { name, screenshots, phone, galleryRatio } = project

  return (
    <ImageGallery
      label={`${name} screenshots`}
      images={screenshots}
      ratio={phone ? "tall" : "wide"}
      labels={labels}
      // The gap follows the site's grids rather than the package's one step.
      className={`max-sm:[--vde-space-md:0.75rem] lg:[--vde-space-md:1.5rem] ${galleryRatio ? RATIOS[galleryRatio] : ""}`}
    />
  )
}
