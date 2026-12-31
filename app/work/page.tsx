import type { Metadata } from "next"
import { Suspense } from "react"
import { PageTitle } from "@/components/headings"
import { PageShell } from "@/components/site-header"
import { FilteredWork, Work } from "@/components/work-grid"

export const metadata: Metadata = {
  title: "Work",
  description: "Games, apps and tools by Nikolay Valev. Most of them are live.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return (
    <PageShell current="/work">
      <div className="flex flex-col gap-8">
        <PageTitle>Work</PageTitle>
        <Suspense fallback={<Work active={null} />}>
          <FilteredWork />
        </Suspense>
      </div>
    </PageShell>
  )
}
