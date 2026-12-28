/**
 * The Engineering page groups build notes by the idea they share rather than
 * by project. Notes come from each project's `engineerNote` in lib/projects.ts;
 * add a theme here, or a slug to an existing one, to change the page.
 */
export interface EngineeringTheme {
  id: string
  title: string
  summary: string
  projects: string[]
}

export const engineeringThemes: EngineeringTheme[] = [
  {
    id: "determinism",
    title: "Same seed, same result",
    summary:
      "If a seed and a list of inputs fully decide what happens, a bug becomes something you can replay and a balance question becomes something you can simulate.",
    projects: ["idle-dungeon-life", "mandate-zero"],
  },
  {
    id: "models",
    title: "Keeping a model honest",
    summary:
      "The model call is the easy part. The work is in the checks around it: what it may say or do, and what happens when it gets that wrong.",
    projects: ["agora", "ralph"],
  },
  {
    id: "contracts",
    title: "Let the build catch it",
    summary:
      "One source of truth that the compiler or the build can check, so a mismatch fails before it ships instead of after.",
    projects: ["design-system", "secondbrain", "quitting-smoking-tracker"],
  },
  {
    id: "by-hand",
    title: "Doing the math by hand",
    summary: "Writing the model yourself, so no library decides what can be shown.",
    projects: ["bondviz"],
  },
]
