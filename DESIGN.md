---
name: Nikolay Valev — Workbench
description: Brutalist-lite. Off-white paper, black ink, 2px rules, hard offset shadows and one yellow highlight.
colors:
  ink: "#111111"
  paper: "#f1efe9"
  surface: "#ffffff"
  sunk: "#e5e2d9"
  soft-ink: "#4a4740"
  highlight: "#ffd23f"
  highlight-ink: "#111111"
  ink-dark: "#ece8df"
  paper-dark: "#141311"
  surface-dark: "#1e1d1a"
  sunk-dark: "#2a2925"
  soft-ink-dark: "#b3ada2"
typography:
  display: "Archivo Black, uppercase, tracking -0.03em, line-height 0.95"
  body: "Space Grotesk"
  label: "JetBrains Mono, 0.75rem, uppercase, tracking 0.02em"
rounded: "0"
border: "2px solid ink"
shadow:
  box: "5px 5px 0 ink"
  button: "3px 3px 0 ink"
---

# Design System: Workbench

## Overview

The site looks like a workbench: paper, black ink, ruled boxes, and a single
highlighter. Everything is square, every container has a 2px ink border, and
anything raised casts a hard offset shadow with no blur. Yellow is the only
color and it means "do this" or "this is current".

The borders, shadows, spacing and button movement come from the Workbench theme
in `@nikolayvalev/design-system`. The colors, fonts and the site's own classes
live in `app/globals.css`. There is no theme provider and no toggle: dark mode
follows the device through `prefers-color-scheme`.

## Tokens

Seven base tokens, redefined for dark mode at `:root` inside a
`prefers-color-scheme: dark` media query:

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--ink` | `#111111` | `#ece8df` | Text, borders, shadows |
| `--paper` | `#f1efe9` | `#141311` | Page background |
| `--surface` | `#ffffff` | `#1e1d1a` | Boxes, buttons, header bar |
| `--sunk` | `#e5e2d9` | `#2a2925` | Row hover, recessed fills |
| `--soft-ink` | `#4a4740` | `#b3ada2` | Secondary text |
| `--highlight` | `#ffd23f` | same | Primary action, Active chip, selection |
| `--highlight-ink` | `#111111` | same | Text on the highlight |

Because borders and shadows are `--ink`, they invert in dark mode with the
text. The highlight stays the same yellow in both modes and its text stays
dark. Print forces the light palette and drops shadows.

**Two namespaces, one source.** Both the Tailwind tokens (`--background`,
`--foreground`, `--border`, ...) and the design-system color tokens
(`--vde-color-*`) are defined as `var()` references to the seven base tokens.
Change a base token and both follow. Never give either namespace a literal color.

## Typography

- **Display:** Archivo Black, always uppercase, tight tracking (-0.03em) and
  leading. Page titles are deliberately modest: one size everywhere, 1.75rem
  stepping to 2.25rem (`components/headings.tsx`). The name appears once, in
  the header. Project names inside boxes use the face without uppercase.
- **Body:** Space Grotesk at 1rem–1.125rem, `leading-relaxed`. Long prose is
  held to 68 characters.
- **Label:** `.font-label`, JetBrains Mono at 0.75rem, uppercase. Used for
  small section labels, facts, dates, project type, and stacks.

## Components

From the package, each behind a thin file that passes in the site's data:

- **`LinkCard`** (`components/work-grid.tsx`): project cards on Work.
- **`FilterGroup`** (`components/work-grid.tsx`): the filter on Work.
- **`LinkList`** (`components/project-list.tsx`): the project list on the home page.
- **`ImageGallery`** (`components/gallery.tsx`): screenshots and their viewer.
- **`FactList`** (`components/project-facts.tsx`): status, type, year, stack, source.
- **`MotionSafeImage`** (`components/screenshot-image.tsx`): a still for reduced motion.

Where the site's spacing differs, set the package's tokens on the component
(`[--vde-space-md:1.25rem]`), not its inner elements.

The site's own shared classes sit in `@layer components` so a Tailwind utility on the same
element still wins.

- **`.wb-box`:** surface fill, 2px ink border, 5px hard shadow. Featured cards,
  the project list, the facts panel, the previous/next nav, the engineering demos.
- **`.wb-btn`:** 44px minimum height, 2px border, 3px shadow. On hover it moves
  up-left 1px with the shadow growing; on press it moves into its shadow.
  Variants: `.wb-btn-accent` (yellow, the one main action on a page),
  `.wb-btn-ink` (filled ink, the live link on a featured card), `.wb-btn-lg`.
  Motion is removed under `prefers-reduced-motion`.
- **`.wb-chip`:** small bordered mono tag. `.wb-chip-accent` is the yellow
  Active chip.
- **`.wb-link`:** 2px underline that turns yellow on hover. Used for the
  current nav item and for inline links that must look like links.
- **`.wb-input`:** text field, 2px border on paper, 16px text. **`.wb-range`:**
  slider with a 2px track and a square yellow handle. Both are used by the
  demos on Engineering.
- **Screenshots** always sit in a box with a
  fixed shape, so nothing moves while they load. Shapes are chosen so no screen
  is cut at the sides; crops only run off the bottom. Animated ones have a still
  for reduced motion.

## Layout

- One container: `max-w-6xl` with `px-4` gutters, `md:px-8`. The header bar,
  main column and footer all share it.
- The header is a bordered bar: "NV" on phones, the full name from `sm` up.
  GitHub joins the nav from `sm` up.
- Two columns on project pages, and the four-column project list, start at `lg`.
  Tablets get the stacked version.
- The resume is one grid: a 13rem column for dates, labels and names, then text.
- A "Skip to content" link appears on keyboard focus.
- Page structure, top to bottom: header bar → page title block → content →
  footer rule.

## Rules

- **One yellow per view.** Use yellow for the single main action on a page
  (Play/Open on a project page, the active filter on Work),
  the Active chip, text selection, and the live value in a demo
  (the slider and its marker, the matched words in the quote check). Not for decoration or headings.
- **Square and ruled.** No border radius, no blur, no gradients, no soft
  shadows. Grouping is done with a 2px rule or a `.wb-box`.
- **Only buttons move.** Boxes and rows never translate; rows change their
  background to `--sunk` on hover.
- **Touch targets are at least 44px** (`min-h-11` or `.wb-btn`).
- **Status is never color alone.** Active is a chip with a word on it.
