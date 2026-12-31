# Product

## What it is

`nikolayvalev.com`, Nikolay Valev's portfolio. One page of work with a short
intro, a page per project, an Engineering page, and a resume. Most projects run
in production at their own subdomain and link out from here.

## Who it's for

- **Recruiters and hiring managers** arriving cold, often on a phone. They need
  who he is, the resume, and proof of shipped work in the first screen.
- **Engineers** reading for judgment. They want how things are built and the
  source.

Both use the same pages. The home page answers the recruiter fast; the project
and Engineering pages give the engineer depth.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | A one-paragraph intro, then **Featured** (Agora and Design System) and **More projects**, a compact list with live links. The name lives only in the header; resume and email are in the nav and footer. |
| `/work` | Every project as a thumbnail card, filterable (All / Games / Apps / Tools). The filter is in the URL. |
| `/projects/[slug]` | Live link first, then screenshots (with a lightbox), the facts panel (status, type, year, stack, source), overview, highlights, and how it's built. Previous/next at the bottom. |
| `/engineering` | Four small demos to play with, each an idea from one project: seeded characters (Idle Dungeon Life), quote checking (Agora), themes as variables (Design System), bond pricing (Bond Visualizer). One or two sentences each; the long notes stay on the project pages. Components are in `components/demos`, their logic in `lib/demos`. The page is meant to grow into things Nikolay finds interesting beyond his own projects. |
| `/resume` | The resume from `lib/resume.ts`, plus every project. No download button; the page prints cleanly, with name and contact details that only appear on paper. |
| 404 | One sentence and a link to Work. |

Redirects: `/projects` goes to `/work`, `/work/:slug` goes to
`/projects/:slug`, and the old `/recruiters` and `/engineers` routes are
redirected too (see `next.config.mjs`).

## Content rules

- Every project links to something running, its source, or both. Nothing is
  described that can't be checked. Private repositories are listed as
  "Private", never linked: visitors would get a 404.
- Each project has a `summary` (one short line for lists and cards, never cut
  off) and a `description` (for its own page).
- Metrics appear only where they are real: the employment claims in the
  resume. No testimonials, logos, traffic numbers, or invented quotes.
- Copy is plain and specific. No filler, no marketing voice.
- Featured projects are flagged with `featured` in `lib/projects.ts`;
  `active` marks ongoing work with an Active chip.

## Technical context

- Next.js 16 App Router, React 19, Tailwind CSS v4, pnpm. Fully static: every
  project page is prerendered with `generateStaticParams`.
- Built on `@nikolayvalev/design-system`. Its tokens are mapped onto the site's
  Workbench theme in `app/globals.css` (see `DESIGN.md`).
- Light and dark follow the device. There is no toggle.
- Deployed on Vercel from `main`.
- Analytics: PostHog (proxied through `/ingest` so ad blockers don't drop it)
  and Vercel Analytics. Outbound live and source clicks are tracked.

## Open items

- Agora and Cultivator are private repositories, so they have no source link.
