"use client";

import { useRef, useState } from "react";

interface GalleryProps {
  name: string;
  images: string[];
  portrait: boolean;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A row of screenshots. Clicking one opens it large in a native <dialog>,
 * which brings focus trapping and Escape-to-close; the arrow keys step through
 * while it is open.
 */
export function Gallery({ name, images, portrait }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const total = images.length;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) => setIndex((i) => (i + by + total) % total);

  // Everything is visible at once: phone screenshots four to a row, landscape
  // images two or three to a row, all cropped to one shape so rows line up.
  // The lightbox shows each image whole.
  const gridClass = portrait
    ? "grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-5"
    : total === 1
      ? ""
      : `grid gap-4 sm:grid-cols-2 md:gap-5 ${total >= 3 ? "lg:grid-cols-3" : ""}`;

  return (
    <>
      <ul className={gridClass}>
        {images.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Enlarge screenshot ${i + 1} of ${total}`}
              className="block w-full cursor-zoom-in border-2 border-border bg-[#1b1712]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${name} screenshot ${i + 1}`}
                loading={i < 2 ? "eager" : "lazy"}
                className={
                  portrait
                    ? "block aspect-[6/11] w-full object-cover object-top"
                    : total === 1
                      ? "block h-auto w-full"
                      : "block aspect-[16/10] w-full object-cover object-top"
                }
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${name} screenshots`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          // A click on the backdrop (the dialog element itself) closes it.
          if (e.target === dialog.current) dialog.current.close();
        }}
        className="m-auto max-h-[94dvh] max-w-[94vw] border-2 border-border bg-card p-0 text-foreground shadow-[6px_6px_0_var(--ink)] backdrop:bg-black/75"
      >
        <div className="flex items-center justify-between gap-4 border-b-2 border-border px-3 py-1.5">
          <span className="font-label" aria-live="polite">
            {pad(index + 1)} / {pad(total)}
          </span>
          <div className="flex gap-1.5">
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="wb-btn min-h-10 px-3"
                  aria-label="Previous screenshot"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="wb-btn min-h-10 px-3"
                  aria-label="Next screenshot"
                >
                  →
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="wb-btn min-h-10 px-3"
            >
              Close
            </button>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[index]}
          alt={`${name} screenshot ${index + 1}`}
          className="block max-h-[calc(94dvh-4rem)] w-auto max-w-full bg-[#1b1712] object-contain"
        />
      </dialog>
    </>
  );
}
