import type { Metadata } from "next"
import { PageTitle } from "@/components/page-title"
import { PageShell } from "@/components/site-header"
import { WorkGrid } from "@/components/work-grid"
import { projects } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Work | Nikolay Valev",
  description: "Every project, most of them live.",
}

export default function WorkPage() {
  return (
    <PageShell current="/work">
      <div className="flex flex-col gap-8">
        <PageTitle>Work</PageTitle>
        <WorkGrid projects={projects} />
      </div>
    </PageShell>
  )
}
