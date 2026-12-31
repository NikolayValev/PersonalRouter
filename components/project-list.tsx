import Link from "next/link";
import { TrackedProjectLink } from "@/components/tracked-project-link";
import { liveLabel, TYPE_LABELS, type Project } from "@/lib/projects";

const STACK_TAGS = 2;

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="wb-box">
      {projects.map((project, i) => (
        <li
          key={project.slug}
          className={`relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3.5 hover:bg-muted md:grid-cols-[15rem_1fr_11rem_7rem] md:gap-6 md:px-5 md:py-4 ${
            i > 0 ? "border-t-2 border-border" : ""
          }`}
        >
          <div className="flex flex-col gap-0.5">
            {/* Stretched link: the whole row opens the project page. */}
            <Link
              href={`/projects/${project.slug}`}
              className="text-base font-semibold after:absolute after:inset-0 md:text-lg"
            >
              {project.name}
            </Link>
            <span className="flex items-center gap-2">
              <span className="font-label md:hidden">
                {TYPE_LABELS[project.type]}
              </span>
              {project.active && (
                <span className="wb-chip wb-chip-accent">Active</span>
              )}
            </span>
          </div>
          <p className="col-span-2 row-start-2 line-clamp-2 text-[0.9375rem] leading-snug text-muted-foreground md:col-span-1 md:row-start-auto">
            {project.description}
          </p>
          <p className="font-label hidden leading-normal text-muted-foreground md:block">
            {TYPE_LABELS[project.type]}
            <br />
            {project.tags.slice(0, STACK_TAGS).join(" · ")}
          </p>
          <div className="relative z-10 justify-self-end">
            {project.liveUrl ? (
              <TrackedProjectLink
                href={project.liveUrl}
                project={project.slug}
                destination="live"
                className="wb-btn min-h-10 px-3.5 text-sm"
              >
                {liveLabel(project, true)} ↗
              </TrackedProjectLink>
            ) : (
              <span aria-hidden className="font-label text-muted-foreground">
                →
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
