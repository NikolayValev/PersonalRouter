/**
 * A small version of how Agora checks a quote against the book. Case,
 * punctuation and dashes don't count. A quote that is a word or a typo away is
 * swapped for the book's own words, and anything further off is removed.
 */
export type QuoteCheck =
  | { status: "empty" }
  /** `start` and `end` say where the words are in the passage. */
  | { status: "kept"; start: number; end: number }
  | { status: "corrected"; start: number; end: number }
  | { status: "removed" }

/** How alike the letters must be, from 0 to 1, to count as a slip. */
const CLOSE_ENOUGH = 0.9
/** Shorter quotes have to be exact: too many phrases sit one word apart. */
const MIN_WORDS_TO_CORRECT = 5
/** The share of a quote's words that must be in the passage as they are. */
const MIN_SHARED_WORDS = 0.6

interface Word {
  plain: string
  start: number
  end: number
}

/** The words of a text, simplified for comparing, with where each one sits. */
function splitWords(text: string): Word[] {
  return Array.from(text.matchAll(/[\p{L}\p{N}'’‘`]+/gu), (match) => ({
    plain: match[0].replace(/['’‘`]/g, "").toLowerCase(),
    start: match.index,
    end: match.index + match[0].length,
  })).filter((word) => word.plain)
}

const join = (words: Word[]) => words.map((word) => word.plain).join(" ")

/** Twice the longest common subsequence over the combined length. */
function similarity(a: string, b: string): number {
  let row = new Array<number>(b.length + 1).fill(0)
  for (const char of a) {
    const next = [0]
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = char === b[j - 1] ? row[j - 1] + 1 : Math.max(row[j], next[j - 1])
    }
    row = next
  }
  return (2 * row[b.length]) / (a.length + b.length)
}

export function checkQuote(quote: string, passage: string): QuoteCheck {
  const wanted = splitWords(quote)
  if (wanted.length === 0) return { status: "empty" }

  const words = splitWords(passage)
  const target = join(wanted)
  const position = (from: number, count: number) => ({
    start: words[from].start,
    end: words[from + count - 1].end,
  })

  for (let from = 0; from + wanted.length <= words.length; from += 1) {
    if (join(words.slice(from, from + wanted.length)) === target) {
      return { status: "kept", ...position(from, wanted.length) }
    }
  }

  const shared = wanted.filter((word) => words.some(({ plain }) => plain === word.plain))
  if (wanted.length < MIN_WORDS_TO_CORRECT || shared.length < wanted.length * MIN_SHARED_WORDS) {
    return { status: "removed" }
  }

  // Try every run of about the same length, to catch dropped and added words.
  let best = { score: 0, start: 0, end: 0 }
  for (let count = wanted.length - 2; count <= wanted.length + 2; count += 1) {
    for (let from = 0; from + count <= words.length; from += 1) {
      const candidate = join(words.slice(from, from + count))
      const lengths = candidate.length + target.length
      if ((2 * Math.min(candidate.length, target.length)) / lengths < CLOSE_ENOUGH) continue
      const score = similarity(target, candidate)
      if (score > best.score) best = { score, ...position(from, count) }
    }
  }
  return best.score >= CLOSE_ENOUGH
    ? { status: "corrected", start: best.start, end: best.end }
    : { status: "removed" }
}
