"use client"

import { useId, useState } from "react"
import { drawCharacter, type Alignment } from "@/lib/demos/character"

const ALIGNMENTS: { id: Alignment; label: string }[] = [
  { id: "holy", label: "Holy" },
  { id: "neutral", label: "Neutral" },
  { id: "unholy", label: "Unholy" },
]

export function CharacterDemo() {
  const inputId = useId()
  const [seed, setSeed] = useState("1987")
  const value = Number(seed)

  return (
    <div className="flex h-full flex-col gap-5">
      <ul className="grid flex-1 grid-cols-3 gap-2 sm:gap-4">
        {ALIGNMENTS.map(({ id, label }) => (
          <li key={id} className="flex flex-col items-center gap-2">
            <svg
              viewBox="136 36 240 428"
              role="img"
              aria-label={`${label} character for number ${value}`}
              className="h-52 w-full sm:h-60"
              // Our own markup, built from a number. Nothing typed reaches it as text.
              dangerouslySetInnerHTML={{ __html: drawCharacter(value, id) }}
            />
            <span className="text-sm text-muted-foreground">{label}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-end gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <label htmlFor={inputId} className="text-sm font-medium">
            Number
          </label>
          <input
            id={inputId}
            value={seed}
            onChange={(event) => setSeed(event.target.value.replace(/\D/g, "").slice(0, 9))}
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            className="wb-input h-11 tabular-nums"
          />
        </div>
        <button
          type="button"
          className="wb-btn shrink-0 whitespace-nowrap"
          onClick={() => setSeed(String(Math.floor(Math.random() * 10_000)))}
        >
          Pick another
        </button>
      </div>
    </div>
  )
}
