"use client"

import { useState } from "react"

const EMAIL = "hello@nikolayvalev.com"

/**
 * The address opens the mail app; the side button copies it, for people
 * without a mail app set up (mailto links do nothing for them).
 */
export function EmailButton() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  }

  return (
    <div className="inline-flex min-h-11 items-stretch border-2 border-border bg-card shadow-[3px_3px_0_var(--ink)]">
      <a href={`mailto:${EMAIL}`} className="inline-flex items-center px-4 text-[0.9375rem] font-medium hover:underline hover:underline-offset-4">
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="font-label min-w-[4.75rem] border-l-2 border-border px-3 hover:bg-muted"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  )
}
