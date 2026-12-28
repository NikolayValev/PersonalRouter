"use client"

import { Printer } from "lucide-react"

/** Opens the browser print dialog, which also offers Save as PDF. */
export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="wb-btn wb-btn-accent print:hidden">
      <Printer aria-hidden className="size-4" />
      Save as PDF
    </button>
  )
}
