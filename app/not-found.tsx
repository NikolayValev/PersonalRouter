import type { Metadata } from "next"
import Link from "next/link"
import { PageTitle } from "@/components/headings"
import { PageShell } from "@/components/site-header"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <PageShell>
      <div className="flex flex-col items-start gap-4">
        <PageTitle>Page not found</PageTitle>
        <p className="text-lg leading-relaxed">There’s nothing at this address. It may have moved.</p>
        <Link href="/work" className="wb-btn mt-2">
          See all work
        </Link>
      </div>
    </PageShell>
  )
}
