import Link from "next/link"
import { Download } from "lucide-react"
import { PrintButton } from "@/components/print-button"
import { resume } from "@/lib/resume"

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="border-2 border-border bg-card px-2 py-0.5 text-sm">{children}</span>
  )
}

export function Resume() {
  return (
    <section className="space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b-2 border-border pb-6">
        <div>
          <h1 className="font-display text-[clamp(2.75rem,8vw,5.5rem)] uppercase leading-[0.95] tracking-[-0.03em]">
            {resume.name}
          </h1>
          <p className="font-label mt-3">
            {resume.title} · {resume.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
          {resume.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="wb-link"
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {link.label}
            </Link>
          ))}
          {resume.pdfUrl ? (
            <Link href={resume.pdfUrl} target="_blank" rel="noreferrer" className="wb-btn wb-btn-accent print:hidden">
              <Download aria-hidden className="size-4" />
              Resume PDF
            </Link>
          ) : (
            <PrintButton />
          )}
        </div>
      </header>

      <p className="max-w-3xl text-base leading-relaxed md:text-[1.0625rem]">{resume.summary}</p>

      <div>
        <h2 className="font-display text-xl uppercase md:text-2xl">Skills</h2>
        <div className="mt-4 space-y-3">
          {resume.skills.map((group) => (
            <div key={group.label} className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
              <span className="font-label w-40 shrink-0 pt-1.5">{group.label}</span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl uppercase md:text-2xl">Experience</h2>
        <div className="mt-4 space-y-6">
          {resume.experience.map((job) => (
            <div key={`${job.role}-${job.org}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className="text-lg font-semibold">
                  {job.role} <span className="font-medium text-muted-foreground">· {job.org}</span>
                </p>
                <p className="font-label">{job.period}</p>
              </div>
              {job.location && <p className="text-sm text-muted-foreground">{job.location}</p>}
              <ul className="mt-3 space-y-2 leading-relaxed">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-foreground" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {resume.education.length > 0 && (
        <div>
          <h2 className="font-display text-xl uppercase md:text-2xl">Education</h2>
          <div className="mt-4 space-y-3">
            {resume.education.map((edu) => (
              <div key={`${edu.credential}-${edu.institution}`} className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p>
                  {edu.credential} <span className="text-muted-foreground">· {edu.institution}</span>
                  {edu.note && <span className="text-muted-foreground"> — {edu.note}</span>}
                </p>
                <p className="font-label">{edu.period}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
