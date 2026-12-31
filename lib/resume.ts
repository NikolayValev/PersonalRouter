// Resume data rendered on /resume by components/resume.tsx.

export interface ResumeExperience {
  role: string
  org: string
  period: string
  location?: string
  bullets: string[]
}

export interface ResumeEducation {
  credential: string
  institution: string
  period: string
  note?: string
}

export interface ResumeSkillGroup {
  label: string
  items: string[]
}

export interface ResumeLink {
  label: string
  href: string
}

export interface Resume {
  name: string
  title: string
  location: string
  summary: string
  skills: ResumeSkillGroup[]
  experience: ResumeExperience[]
  education: ResumeEducation[]
  links: ResumeLink[]
}

export const resume: Resume = {
  name: "Nikolay Valev",
  title: "Software Engineer",
  location: "New York metro area",
  summary:
    "Frontend engineer who also works across the stack. At Medscape I build and maintain a Vue 3 design system used on about a dozen sites. In my own time I build games, a bond-pricing tool, and the component library this site runs on.",
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "C/C++", "SQL", "HTML/CSS"],
    },
    {
      label: "Frameworks",
      items: ["Vue 3", "React", "Next.js", "Node.js", "Express", "Tailwind", "Sass"],
    },
    {
      label: "Tooling",
      items: ["Git", "GitLab CI/CD", "Webpack", "Vite", "Turborepo", "Jest", "Playwright", "REST", "gRPC", "WCAG"],
    },
    {
      label: "Cloud & data",
      items: ["AWS", "Firebase", "PostgreSQL", "MongoDB", "DynamoDB", "S3", "GraphQL"],
    },
    {
      label: "AI",
      items: ["Claude API", "MCP", "RAG", "pgvector"],
    },
  ],
  experience: [
    {
      role: "Frontend Software Developer",
      org: "Medscape",
      period: "Oct 2022 – Present",
      location: "Newark, New Jersey",
      bullets: [
        "Built a Vue 3 design system used by 3 affiliates and 12 sites (Medscape, Univadis, JIM) across several CMSs. Slot-based components and shared theming cut content-integration time by 25%.",
        "Led the Vue 2 to Vue 3 migration of a large multi-site codebase, which brought faster builds and smaller bundles.",
        "Built mobile infinite scroll with virtual scrolling and lazy-loaded micro-frontends. Retention went up 20% and engagement 15%.",
        "Automated deploys in GitLab CI/CD with Jest, ESLint, and Prettier checks, which cut deployment errors by 40%.",
      ],
    },
    {
      role: "Web Developer Intern",
      org: "Superfan",
      period: "May 2022 – Oct 2022",
      location: "Brooklyn, New York",
      bullets: [
        "Built an affiliate ticketing integration with Ticketmaster, SeatGeek, and two other platforms. It let clients offer discount codes and became the company's first recurring revenue.",
        "Built React components for creator-facing features, working with PMs in sprints.",
      ],
    },
    {
      role: "Network Support Technician",
      org: "Ramapo College of New Jersey",
      period: "Sep 2018 – May 2022",
      location: "Mahwah, New Jersey",
      bullets: [
        "Wrote PHP and Cisco CLI scripts to manage 20K+ network devices, replacing manual configuration.",
        "Set up campus network infrastructure (access points, VLANs, DHCP) for 6K+ users.",
      ],
    },
  ],
  education: [
    {
      credential: "B.S. Computer Science, Minor in Mathematics",
      institution: "Ramapo College of New Jersey",
      period: "2018 – 2022",
      note: "Cum Laude, GPA 3.5 · Dean's List · Presidential Scholar",
    },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/NikolayValev" },
    { label: "LinkedIn", href: "https://linkedin.com/in/nikolayvalev" },
    { label: "Email", href: "mailto:hello@nikolayvalev.com" },
  ],
}
