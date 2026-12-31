"use client"

import { useRef, useState } from "react"
import { ScreenshotImage } from "@/components/screenshot-image"
import type { Project } from "@/lib/projects"

const RATIOS = { "16/10": "aspect-[16/10]", "10/7": "aspect-[10/7]", "28/15": "aspect-[28/15]" }

/** Columns, by how many screenshots there are. Phone screenshots never stack. */
function columns(count: number, phone: boolean) {
  if (count === 1) return ""
  if (count === 2) return "sm:grid-cols-2"
  if (count === 3) return phone ? "grid-cols-3" : "sm:grid-cols-3"
  return "grid-cols-2 sm:grid-cols-4"
}

/**
 * A project's screenshots, cropped to one shape so the rows line up. Clicking
 * one shows it whole in a native <dialog>, which brings focus handling and
 * Escape-to-close; the arrow keys step through.
 */
export function Gallery({ project }: { project: Project }) {
  const { name, screenshots, phone = false, galleryRatio = "16/10" } = project
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const total = screenshots.length

  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const step = (by: number) => setIndex((i) => (i + by + total) % total)
  const ratio = phone ? "aspect-[4/5]" : RATIOS[galleryRatio]

  return (
    <>
      <ul className={`grid gap-3 sm:gap-4 lg:gap-6 ${columns(total, phone)}`}>
        {screenshots.map((shot, i) => (
          <li key={shot.src}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Enlarge: ${shot.alt}`}
              className="block w-full cursor-zoom-in border-2 border-border bg-muted"
            >
              <ScreenshotImage
                shot={shot}
                alt=""
                eager
                className={`block w-full object-cover object-top ${ratio}`}
              />
            </button>
          </li>
        ))}
      </ul>

      {/* One fixed size, so the buttons stay put while stepping through. */}
      <dialog
        ref={dialog}
        aria-label={`${name} screenshots`}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1)
          if (event.key === "ArrowLeft") step(-1)
        }}
        onClick={(event) => {
          // A click beside the image closes it, as a click outside would.
          if (event.target instanceof HTMLElement && event.target.dataset.close !== undefined) dialog.current?.close()
        }}
        data-close
        className="m-0 size-full max-h-none max-w-none flex-col bg-background p-4 text-foreground backdrop:bg-background open:flex sm:p-6"
      >
        <div className="flex shrink-0 justify-between gap-3">
          <div className="flex gap-3">
            {total > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} className="wb-btn w-11 px-0" aria-label="Previous screenshot">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} className="wb-btn w-11 px-0" aria-label="Next screenshot">
                  →
                </button>
              </>
            )}
          </div>
          <button type="button" onClick={() => dialog.current?.close()} className="wb-btn">
            Close
          </button>
        </div>
        <div data-close className="flex min-h-0 flex-1 items-center justify-center pt-4 sm:pt-6">
          <ScreenshotImage
            key={screenshots[index].src}
            shot={screenshots[index]}
            className="block max-h-full max-w-full border-2 border-border"
          />
        </div>
        {total > 1 && (
          <p className="sr-only" aria-live="polite">
            Screenshot {index + 1} of {total}
          </p>
        )}
      </dialog>
    </>
  )
}
