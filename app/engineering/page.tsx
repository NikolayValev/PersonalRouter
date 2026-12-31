import type { Metadata } from "next"
import Link from "next/link"
import { BondDemo } from "@/components/demos/bond-demo"
import { CharacterDemo } from "@/components/demos/character-demo"
import { QuoteDemo } from "@/components/demos/quote-demo"
import { ThemeDemo } from "@/components/demos/theme-demo"
import { PageTitle } from "@/components/headings"
import { PageShell } from "@/components/site-header"
import { getProject } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Engineering",
  description: "A few ideas from my projects, small enough to try on the page.",
  alternates: { canonical: "/engineering" },
}

/** One idea each: a title, a sentence, and something to try. */
const ideas = [
  {
    title: "Same number, same character",
    text: "Characters in Idle Dungeon Life are drawn from a number. Type the same one and you get the same character back.",
    project: "idle-dungeon-life",
    demo: <CharacterDemo />,
  },
  {
    title: "Is that really in the book?",
    text: "AI can misquote. Agora looks up every quote its tutor uses, and fixes it or drops it.",
    project: "agora",
    demo: <QuoteDemo />,
  },
  {
    title: "A theme is just variables",
    text: "The card and its button stay the same. Each theme only changes the CSS variables they read.",
    project: "design-system",
    demo: <ThemeDemo />,
    flush: true,
  },
  {
    title: "Bond prices bend",
    text: "A $1,000 bond paying 4% for 20 years. The dashed line is the usual shortcut for its price. Move the yield and it drifts.",
    project: "bondviz",
    demo: <BondDemo />,
  },
]

export default function EngineeringPage() {
  return (
    <PageShell current="/engineering">
      <header className="flex flex-col gap-4">
        <PageTitle>Engineering</PageTitle>
        <p className="text-lg leading-relaxed">A few ideas from my projects that I like. Try them.</p>
      </header>

      <div className="mt-10 grid gap-x-10 gap-y-14 md:mt-12 lg:grid-cols-2 lg:gap-y-16">
        {ideas.map(({ title, text, project: slug, demo, flush }) => {
          const project = getProject(slug)
          return (
            <section key={slug} aria-labelledby={slug} className="row-span-3 grid grid-rows-subgrid gap-y-5">
              <div className="flex max-w-prose flex-col gap-2">
                <h2 id={slug} className="text-balance text-xl font-semibold leading-snug">
                  {title}
                </h2>
                <p className="text-pretty leading-relaxed text-muted-foreground">{text}</p>
              </div>
              <div className={`wb-box min-w-0 ${flush ? "" : "p-5 sm:p-6"}`}>{demo}</div>
              {project && (
                <p>
                  <Link href={`/projects/${slug}`} className="wb-link inline-flex min-h-11 items-center font-medium">
                    {project.name}
                  </Link>
                </p>
              )}
            </section>
          )
        })}
      </div>
    </PageShell>
  )
}
