# nikolayvalev.com

Personal site: projects, resume, and a few demos.

Next.js (App Router), React 19, Tailwind v4, built on
[`@nikolayvalev/design-system`](https://designsystem.nikolayvalev.com). Every route is static.

| Route | What's there |
|---|---|
| `/` | Intro, featured projects, and a compact list of the rest |
| `/work` | Every project as a thumbnail grid; the filter is in the URL (`?type=games`) |
| `/projects/[slug]` | One page per project: screenshots, overview, highlights, how it's built |
| `/resume` | Resume |
| `/engineering` | Four small demos of ideas from the projects |

`/projects` redirects to `/work`; `/work/:slug`, `/recruiters` and `/engineers` redirect to
the new paths.

The look is the design system's Workbench theme: paper, ink, 2px rules, hard shadows and one
yellow highlight. The site's colors and fonts are set in `app/globals.css`. Dark mode follows the device setting; there is no toggle.

Project data lives in `lib/projects.ts`, resume data in `lib/resume.ts`. Screenshots go in
`public/projects/<slug>/` as WebP, already sized: they are served as they are.

Share images are generated at build time from `lib/share-image.tsx`.

```bash
pnpm install
pnpm dev
```

Deployed on Vercel from `main`. Analytics: PostHog (proxied through `/ingest`) and Vercel Analytics.
