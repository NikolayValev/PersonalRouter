"use client"

import { useId, useState } from "react"
import { checkQuote, type QuoteCheck } from "@/lib/demos/quote"

/** Plato, Euthyphro, in Benjamin Jowett's translation (public domain). */
const PASSAGE =
  "The point which I should first wish to understand is whether the pious or holy is beloved by the gods because it is holy, or holy because it is beloved of the gods."

const EXAMPLES = [
  { label: "Exact", quote: "holy because it is beloved of the gods" },
  { label: "One word off", quote: "holy because it is loved of the gods" },
  { label: "Made up", quote: "the gods love good people because they are good" },
]

const LABELS: Record<QuoteCheck["status"], string> = {
  empty: "Waiting",
  kept: "Kept",
  corrected: "Corrected",
  removed: "Removed",
}

function resultText(result: QuoteCheck) {
  switch (result.status) {
    case "empty":
      return "Type a quote, or pick one above."
    case "removed":
      return "That isn’t in the passage."
    default:
      return `“${PASSAGE.slice(result.start, result.end)}”`
  }
}

/** The passage, with the words the quote came from highlighted. */
function Passage({ result }: { result: QuoteCheck }) {
  if (result.status === "empty" || result.status === "removed") return PASSAGE
  return (
    <>
      {PASSAGE.slice(0, result.start)}
      <mark className="bg-accent text-accent-foreground">{PASSAGE.slice(result.start, result.end)}</mark>
      {PASSAGE.slice(result.end)}
    </>
  )
}

export function QuoteDemo() {
  const inputId = useId()
  const [quote, setQuote] = useState(EXAMPLES[1].quote)
  const result = checkQuote(quote, PASSAGE)

  return (
    <div className="flex h-full flex-col gap-5">
      <figure className="flex flex-col gap-2">
        <blockquote className="text-pretty leading-relaxed">
          <Passage result={result} />
        </blockquote>
        <figcaption className="text-sm text-muted-foreground">Socrates, in Plato’s Euthyphro</figcaption>
      </figure>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-medium">
          Quote to check
        </label>
        <textarea
          id={inputId}
          value={quote}
          onChange={(event) => setQuote(event.target.value)}
          rows={2}
          maxLength={200}
          spellCheck={false}
          className="wb-input resize-none py-2 leading-relaxed"
        />
        <div className="-mx-2 flex flex-wrap">
          {EXAMPLES.map((example) => (
            <button
              key={example.label}
              type="button"
              aria-pressed={quote === example.quote}
              onClick={() => setQuote(example.quote)}
              className="min-h-11 whitespace-nowrap px-2 text-sm font-medium underline-offset-4 hover:underline aria-pressed:underline aria-pressed:decoration-2"
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>

      <div role="status" className="mt-auto flex min-h-20 flex-col gap-1 border-t-2 border-border pt-4">
        <span className="font-semibold">{LABELS[result.status]}</span>
        <span className="text-pretty">{resultText(result)}</span>
      </div>
    </div>
  )
}
