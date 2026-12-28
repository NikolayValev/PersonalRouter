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
| `/` | Name, one-line intro, Resume and email. Then **Featured** (Agora and Design System) and **Everything else**, a filterable list (All / Games / Apps / Tools). |
| `/projects/[slug]` | Live link first, then screenshots (with a lightbox), the facts panel (status, type, year, stack, source), overview, highlights, and how it's built. Previous/next at the bottom. |
| `/engineering` | Build notes grouped by the idea they share, such as determinism or guardrails around models. Themes are in `lib/engineering.ts`; the notes are each project's `engineerNote`. This page is meant to grow into things Nikolay finds interesting beyond his own projects. |
| `/resume` | The resume from `lib/resume.ts`, plus every project. "Save as PDF" prints the page until a real PDF is added (`pdfUrl`). |

Redirects: `/projects` and `/work` go to `/#work`, `/work/:slug` goes to
`/projects/:slug`, and the old `/recruiters` and `/engineers` routes are
redirected too (see `next.config.mjs`).

## Content rules

- Every project links to something running, its source, or both. Nothing is
  described that can't be checked.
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

- Cultivator has no public source link yet.
- The resume PDF isn't in the repo; `pdfUrl` is `null`, so the resume page
  offers Save as PDF instead.
