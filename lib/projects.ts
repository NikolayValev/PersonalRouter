export type ProjectType = "game" | "library" | "app" | "finance" | "tool"
export type ProjectStatus = "live" | "wip"

export interface Screenshot {
  src: string
  /** What the screenshot shows, for people who can't see it. */
  alt: string
  /** Shown instead of an animated image when reduced motion is on. */
  still?: string
}

export interface Project {
  slug: string
  name: string
  /** One short line for lists and cards. It should fit without being cut off. */
  summary: string
  /** One or two sentences, at the top of the project page. */
  description: string
  overview?: string
  highlights?: string[]
  type: ProjectType
  status: ProjectStatus
  /** Being worked on right now. */
  active?: boolean
  year: number
  tags: string[]
  liveUrl?: string
  /** Public repositories only: a private one is a 404 for visitors. */
  sourceUrl?: string
  /** Card image, where the first screenshot is too wide to crop well. */
  thumb?: string
  /** The first one is the thumbnail (the first two, for phone screenshots). */
  screenshots: Screenshot[]
  /** Phone screenshots, which are shown side by side. */
  phone?: boolean
  /** Shape of the gallery's thumbnails, where 16/10 would cut the images. */
  galleryRatio?: "10/7" | "28/15"
  /** Leads the home page as a large card. */
  featured?: boolean
  /** Implementation notes, shown on the project page. */
  engineerNote?: string
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "Live",
  wip: "In progress",
}

export const TYPE_LABELS: Record<ProjectType, string> = {
  game: "Game",
  library: "Library",
  app: "App",
  finance: "Finance",
  tool: "Tool",
}

/** Order matters: it is the order of the home page list and of previous/next on project pages. */
export const projects: Project[] = [
  {
    slug: "agora",
    name: "Agora",
    summary: "Short philosophy lessons with a tutor that can only quote the text.",
    description:
      "Short philosophy lessons on Plato and the Stoics. You read a passage, map the argument, and talk it through with a tutor that can only quote the text.",
    overview:
      "Each session takes ten to fifteen minutes. You read a public-domain translation, lay out the argument with claim cards, and discuss it with a tutor. The cards then go into spaced review. The first track runs from the Euthyphro to Marcus Aurelius. It’s built with Expo, and the web version is live.",
    highlights: [
      "The tutor has to cite the passage it quotes. The server checks each quote against that passage and fixes or removes it before it’s shown.",
      "In CI, a second model tries to get the tutor to misquote or give answers away, and the test fails if one of those replies would reach the screen.",
      "Works offline on SQLite, in the browser too through WebAssembly. Sync uses grow-only sets and last-writer-wins registers, so edits can’t conflict.",
      "Review schedules aren’t synced. Each device rebuilds them from the review log, so two phones used offline end up with the same schedule.",
      "Tests cover the database migrations and row-level security, run against PGlite.",
    ],
    type: "app",
    status: "live",
    active: true,
    year: 2026,
    tags: ["Expo", "React Native", "TypeScript", "FastAPI", "Supabase", "SQLite", "Claude"],
    liveUrl: "https://agora.nikolayvalev.com/",
    thumb: "/projects/agora/thumb.webp",
    galleryRatio: "28/15",
    screenshots: [
      { src: "/projects/agora/loop.webp", alt: "The four steps of a session side by side: read, map the argument, defend it, review." },
      { src: "/projects/agora/app.webp", alt: "The home screen, the map of ideas, the library search, and the page on how the tutor is kept honest." },
      { src: "/projects/agora/dark.webp", alt: "The home screen, an argument map and the map of ideas in dark mode." },
    ],
    featured: true,
    engineerNote:
      "The model can only quote by citing a segment ID. Before a reply goes out, the server looks up each quote in the cited text and keeps it, corrects it to the translation’s wording, points it at the right segment, or drops it. If a reply gives away a step the learner hasn’t reached, it’s retried once and then replaced with a scripted line. On the data side, every write goes to on-device SQLite first. Replicated tables are grow-only sets or last-writer-wins registers stamped with a hybrid logical clock, and review state is derived on each device from the event log rather than synced. A seeded random test puts three devices with skewed clocks through offline periods and checks that they end up in the same state.",
  },
  {
    slug: "cultivator",
    name: "Cultivator",
    summary: "A cultivation game about one life at a time.",
    description:
      "A cultivation game about one life at a time. Draw a technique you can’t reroll, swear to a guild, and build up a sect that outlasts you.",
    overview:
      "Each life starts with a single draw from a pool of breathing techniques, ranked from Trash to Broken. Whatever you pull sets your stats and how fast you gather qi, and it can’t be traded or rerolled. You then swear to a guild, which decides the resource you gather for the rest of that life. What you raise for one of seven sects stays standing after you die, so later lives build on earlier ones.",
    highlights: [
      "One technique per life, from Trash to Broken, with no rerolls. Draws bank up over real time, six at most.",
      "A technique you don’t want can be recycled into fodder instead of played.",
      "Six guilds, each tied to one resource: spirit grain, ore, abyss catch, herbs, and more.",
      "Seven sects with permanent buildings that carry over between lives.",
      "Pixel-art scenes, built in Godot and exported to WebAssembly for the browser.",
    ],
    type: "game",
    status: "live",
    active: true,
    year: 2026,
    tags: ["Godot", "WebAssembly"],
    liveUrl: "https://cultivator.nikolayvalev.com/",
    screenshots: [
      { src: "/projects/cultivator/03-guild.webp", alt: "Choosing a guild to swear to, each with the resource it gathers." },
      { src: "/projects/cultivator/04-legacy.webp", alt: "Raising a permanent building for the Azure Cloud Sect." },
      { src: "/projects/cultivator/01-draw.webp", alt: "Before a life begins: one sealed technique to draw, no rerolls." },
    ],
    phone: true,
  },
  {
    slug: "idle-dungeon-life",
    name: "Idle Dungeon Life",
    summary: "An idle RPG where your adventurer ages in real time.",
    description:
      "An idle RPG where your adventurer ages in real time and keeps diving deeper until their lifespan runs out. Each death funds upgrades for the next life.",
    overview:
      "You send an adventurer into a chain of dungeons. They age, pick up traits, and push deeper until they die of old age. What they earn carries over as “legacy ash” for permanent unlocks. It runs in the browser and as a mobile app through Capacitor.",
    highlights: [
      "Health is lifespan. A run is one lifetime, and the character dies when it runs out, not from damage.",
      "Three legacy paths, each with its own talent tree.",
      "Offline progress is simulated on return, with a summary of what happened while you were away.",
      "A “Watch demo” mode plays a full lifetime in a sandbox that never touches your save.",
    ],
    type: "game",
    status: "live",
    year: 2026,
    tags: ["TypeScript", "Phaser 3", "Vite", "Capacitor", "Vitest", "Playwright"],
    liveUrl: "https://dungeonlife.nikolayvalev.com/",
    sourceUrl: "https://github.com/NikolayValev/IdleDungeonLife",
    screenshots: [
      { src: "/projects/idle-dungeon-life/02-early-chapel.webp", alt: "A new adventurer, with their traits and current plan." },
      { src: "/projects/idle-dungeon-life/05-talents.webp", alt: "The talent tree." },
      { src: "/projects/idle-dungeon-life/08-death-legacy.webp", alt: "The end of a run: what it earned, and the legacy path to choose next." },
      { src: "/projects/idle-dungeon-life/03-mid-dungeon.webp", alt: "The list of dungeons, with a forecast for each." },
    ],
    phone: true,
    engineerNote:
      "All game logic is one pure, event-sourced reducer with no Phaser dependency, so it runs headless in Node. The RNG is seeded, which means the same seed and events always give the same result. That makes offline catch-up trustworthy and lets a balance simulator run the real game across many seeds and strategies. Saves are versioned and migrated field by field. Vitest covers the logic, and a Playwright suite drives the game in a browser; it also took the screenshots on this page.",
  },
  {
    slug: "design-system",
    name: "Design System",
    summary: "A React component library with 13 themes.",
    description:
      "A React component library with 13 themes. It’s on npm, and a hosted MCP server lets coding agents install components. This site uses it.",
    overview:
      "Components take every color, font, and spacing value from CSS variables, so a theme is a set of variables, not a code change. Each of the 13 themes has a light and a dark palette. A hosted MCP server lists the components, so tools like Claude Code or Cursor can install them.",
    highlights: [
      "Colors are defined in OKLCH, with aliases that match shadcn’s variable names.",
      "13 themes, each with light and dark palettes, switchable at runtime.",
      "A hosted MCP server lets coding agents browse and install components.",
      "A Turborepo and pnpm monorepo, with Storybook visual-regression tests and versioned releases.",
    ],
    active: true,
    type: "library",
    status: "live",
    year: 2026,
    tags: ["TypeScript", "React", "Tailwind", "Storybook", "Turborepo", "MCP"],
    liveUrl: "https://designsystem.nikolayvalev.com/",
    sourceUrl: "https://github.com/NikolayValev/design-system",
    screenshots: [
      { src: "/projects/design-system/visions.gif", alt: "The same reading app shown in each theme, one after another.", still: "/projects/design-system/visions-still.webp" },
      { src: "/projects/design-system/visions-grid.webp", alt: "The same page in all 13 themes, each split into light and dark." },
    ],
    galleryRatio: "10/7",
    featured: true,
    engineerNote:
      "No component hardcodes a color. Everything reads named CSS variables defined in OKLCH, so switching themes only swaps variables. Besides the npm package, a hosted MCP server serves the component list so a coding agent can add components to a project. This site uses the package and overrides a few variables for its own look.",
  },
  {
    slug: "bondviz",
    name: "Bond Visualizer",
    summary: "The U.S. Treasury yield curve, and a bond pricer.",
    description:
      "Plots the U.S. Treasury yield curve from live data and prices bonds: present value, duration, convexity, and parallel-shift scenarios.",
    overview:
      "A tool for looking at Treasury yields. It pulls live data, draws the yield curve, and prices bonds with continuous compounding. There’s also a portfolio view and a PCA breakdown of how the curve moves.",
    highlights: [
      "Live Treasury data drives the yield curve.",
      "Present value, duration, convexity, and parallel-shift scenarios.",
      "Portfolio view and PCA on the curve’s main movements.",
      "Charts drawn directly in D3, without a charting library.",
    ],
    type: "finance",
    status: "live",
    year: 2026,
    tags: ["TypeScript", "React", "Python", "Pandas", "D3", "C++"],
    liveUrl: "https://bondviz.nikolayvalev.com/",
    sourceUrl: "https://github.com/NikolayValev/bondviz",
    screenshots: [
      { src: "/projects/bondviz/card.webp", alt: "The Bond Visualizer home page, with a snapshot of Treasury yields and spreads." },
    ],
    engineerNote:
      "The bond math is written by hand on continuous compounding: present value, duration, convexity, and parallel shifts over live Treasury data. The charts are drawn in D3 directly rather than with a charting library.",
  },
  {
    slug: "ralph",
    name: "Ralph",
    summary: "An agent that turns Linear tickets into pull requests.",
    description:
      "An agent that picks up Linear tickets on a schedule, makes one change per run, and opens a pull request. It is never allowed to merge.",
    overview:
      "Ralph watches a Linear backlog for tickets labelled autonomous-eligible. On each scheduled run it takes one ticket, makes one bounded change, opens a pull request, and stops. A human reviews and merges. Most of the code is about keeping it from doing damage when something goes wrong.",
    highlights: [
      "Never merges and never deploys. Every run ends with a PR waiting for review.",
      "Checks credentials and tooling before starting, and refuses to run if anything is off.",
      "A circuit breaker pauses the schedule after repeated failures.",
      "A local Ollama model triages tickets before any paid model is called.",
      "Posts each run to Slack. Runs on Windows under Task Scheduler, without WSL.",
    ],
    type: "tool",
    status: "wip",
    year: 2026,
    tags: ["Python", "Claude Code", "Linear", "Slack", "Ollama"],
    sourceUrl: "https://github.com/NikolayValev/Agentic-Ralph-runner",
    screenshots: [],
    engineerNote:
      "The agent loop is simple. The work is in the limits around it: one change per run, a PR that always waits for a human, and no merge or deploy permissions. Before each run a preflight checks the credentials and tools and confirms the test command exits rather than watching. If anything fails, it doesn’t start. After repeated failures a circuit breaker pauses the schedule. A local Ollama model does triage so the paid model is only called for real work.",
  },
  {
    slug: "quitting-smoking-tracker",
    name: "Quitting Smoking Tracker",
    summary: "Tracks your smoke-free streak and helps with cravings.",
    description:
      "Tracks your smoke-free streak, health and savings milestones, and helps with cravings. There’s a public demo that needs no account.",
    overview:
      "Log your streak and see the health and money you’ve recovered over time. When a craving hits, there are breathing exercises and step-by-step coping prompts. The same code runs a public demo on sample data and a signed-in mode backed by Postgres.",
    highlights: [
      "A public demo at /demo with the full interface on sample data.",
      "Signed-in mode stores each user’s logs in Neon Postgres, behind Clerk.",
      "Streaks, health milestones, and money saved.",
      "Breathing exercises and coping steps for cravings.",
    ],
    type: "app",
    status: "live",
    year: 2026,
    tags: ["Next.js", "TypeScript", "Drizzle", "Neon Postgres", "Clerk", "Playwright"],
    liveUrl: "https://smoking.nikolayvalev.com/",
    sourceUrl: "https://github.com/NikolayValev/quitting-smoking-tracker",
    screenshots: [
      { src: "/projects/quitting-smoking-tracker/card.webp", alt: "The home page of the Quitting Smoking Tracker." },
    ],
    engineerNote:
      "The demo and the real app share every component. Only the data source changes: a seeded fixture for /demo, user-scoped rows in Neon Postgres behind Clerk for signed-in users. So the demo is the real app, not a tour.",
  },
  {
    slug: "secondbrain",
    name: "Second Brain",
    summary: "Search and ask questions over your own notes.",
    description:
      "Search and ask questions over an Obsidian vault. Answers come from your own notes.",
    overview:
      "Capture notes to an inbox, search across everything, and ask questions answered from your own writing using retrieval over an Obsidian vault. A FastAPI service handles indexing and retrieval. The Next.js frontend’s API client is generated from the service’s OpenAPI schema.",
    highlights: [
      "Question answering over your own notes, with retrieval from the vault.",
      "Semantic search with embeddings stored in Postgres via pgvector.",
      "OpenAI, Anthropic, and Google models behind one interface.",
      "Typed frontend client generated from the backend’s OpenAPI schema.",
    ],
    type: "app",
    status: "live",
    year: 2026,
    tags: ["Next.js", "FastAPI", "pgvector", "Obsidian", "OpenAPI"],
    liveUrl: "https://secondbrain.nikolayvalev.com/",
    sourceUrl: "https://github.com/NikolayValev/second-brain-ui",
    screenshots: [
      { src: "/projects/secondbrain/card.webp", alt: "The Second Brain home page." },
    ],
    engineerNote:
      "A FastAPI service indexes the vault and stores embeddings in Postgres with pgvector. The Next.js client is generated from the service’s OpenAPI schema, so an API change fails the build instead of failing in production. Model providers share one interface, so switching between OpenAI, Anthropic, and Google is a config change.",
  },
  {
    slug: "mandate-zero",
    name: "Mandate Zero",
    summary: "A turn-based crisis simulation.",
    description:
      "A turn-based crisis simulation. Runs are seeded, so the same seed always plays out the same way.",
    overview:
      "You manage an escalating crisis one turn at a time. The simulation is deterministic: a seed fully decides a run, which makes runs replayable and the logic testable. It supports several languages and optional sign-in for saved runs.",
    highlights: [
      "Same seed, same run, every time.",
      "Multiple languages.",
      "Optional sign-in to save runs.",
    ],
    type: "game",
    status: "live",
    year: 2026,
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    liveUrl: "https://mandate-zero.nikolayvalev.com/",
    sourceUrl: "https://github.com/NikolayValev/mandate-zero",
    screenshots: [
      { src: "/projects/mandate-zero/card.webp", alt: "The briefing before the first turn of Mandate Zero." },
    ],
    engineerNote:
      "The simulation is deterministic: the same seed always produces the same run, which makes it replayable and easy to test. Translations and optional auth sit outside the simulation core, so neither can affect a run.",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

/** "Everything else" on the home page. */
export const otherProjects = projects.filter((p) => !p.featured)

/** Label for the live link: games are played, everything else is opened. */
export function liveLabel(project: Project, short = false): string {
  if (project.type === "game") return short ? "Play" : "Play in browser"
  return short ? "Open" : project.type === "library" ? "Open site" : "Open app"
}

/** Neighbours in list order, wrapping at both ends. */
export function adjacentProjects(slug: string): { previous: Project; next: Project } {
  const index = projects.findIndex((p) => p.slug === slug)
  const at = (i: number) => projects[(i + projects.length) % projects.length]
  return { previous: at(index - 1), next: at(index + 1) }
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

/** Filters on the Work page. A filter is hidden when nothing matches it. */
export const PROJECT_FILTERS: { id: string; label: string; types?: ProjectType[] }[] = [
  { id: "all", label: "All" },
  { id: "games", label: "Games", types: ["game"] },
  { id: "apps", label: "Apps", types: ["app"] },
  { id: "tools", label: "Tools", types: ["library", "tool", "finance"] },
]
