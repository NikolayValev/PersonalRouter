import Link from "next/link"
import { Bullets } from "@/components/bullets"
import { PageTitle, SectionHeading } from "@/components/headings"
import { projects } from "@/lib/projects"
import { resume } from "@/lib/resume"

/**
 * Every row on the page shares one grid: a narrow column for the label, date
 * or name, and one for the text.
 */
const ROW = "grid gap-x-8 gap-y-1 sm:grid-cols-[13rem_minmax(0,1fr)] print:grid-cols-[13rem_minmax(0,1fr)]"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5 print:gap-3">
      <SectionHeading>{title}</SectionHeading>
      {children}
    </section>
  )
}

export function Resume() {
  return (
    <div className="flex flex-col gap-12 print:gap-6">
      <header className="flex flex-col gap-4">
        <div className="print:hidden">
          <PageTitle>Resume</PageTitle>
        </div>
        {/* On paper there is no site header, so the name and contacts go here. */}
        <div className="hidden print:block">
          <p className="font-display text-3xl uppercase leading-none">{resume.name}</p>
          <p className="mt-2 flex flex-wrap gap-x-5">
            {resume.contact.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        </div>
        <p className="max-w-[68ch] text-pretty text-lg leading-relaxed print:text-base">{resume.summary}</p>
      </header>

      <Section title="Experience">
        {resume.experience.map((job) => (
          <article key={`${job.role}-${job.org}`} className={`${ROW} break-inside-avoid not-first-of-type:mt-3`}>
            <p className="font-label text-muted-foreground sm:pt-1.5">{job.period}</p>
            <div className="max-w-[68ch]">
              <h3 className="text-lg font-semibold leading-snug">
                {job.role}, {job.org}
              </h3>
              <p className="mb-3 text-muted-foreground">{job.location}</p>
              <Bullets items={job.bullets} />
            </div>
          </article>
        ))}
      </Section>

      <Section title="Skills">
        <dl className="flex flex-col gap-3 print:gap-1">
          {resume.skills.map((group) => (
            <div key={group.label} className={`${ROW} items-baseline`}>
              <dt className="font-label text-muted-foreground">{group.label}</dt>
              <dd className="max-w-[68ch] text-pretty leading-relaxed">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        {resume.education.map((school) => (
          <div key={school.credential} className={ROW}>
            <p className="font-label text-muted-foreground sm:pt-1.5">{school.period}</p>
            <div>
              <h3 className="text-lg font-semibold leading-snug">{school.credential}</h3>
              <p className="text-muted-foreground">{school.institution}</p>
              <p className="mt-1">{school.note}</p>
            </div>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        <ul className="flex flex-col gap-3 print:gap-1">
          {projects.map((project) => (
            <li key={project.slug} className={ROW}>
              <Link href={`/projects/${project.slug}`} className="wb-link justify-self-start font-semibold">
                {project.name}
              </Link>
              <p className="text-balance text-muted-foreground">{project.summary}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
