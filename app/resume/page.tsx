import type { Metadata } from "next"
import { Resume } from "@/components/resume"
import { PageShell } from "@/components/site-header"

export const metadata: Metadata = {
  title: "Resume",
  description: "Nikolay Valev’s experience, skills, education and projects.",
  alternates: { canonical: "/resume" },
}

export default function ResumePage() {
  return (
    <PageShell current="/resume">
      <Resume />
    </PageShell>
  )
}
