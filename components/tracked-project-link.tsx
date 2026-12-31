"use client"

import type React from "react"
import posthog from "posthog-js"

interface TrackedProjectLinkProps {
  href: string
  /** Project slug, so the event can be grouped per project. */
  project: string
  /** Whether it opens the running project or its code. */
  destination: "live" | "source"
  /** Names the link in full where the visible text is only "Open" or "Play". */
  label?: string
  className?: string
  children: React.ReactNode
}

/**
 * Outbound project link that reports the click to PostHog. A client component
 * of its own, so the pages and lists that use it can stay on the server.
 */
export function TrackedProjectLink({ href, project, destination, label, className, children }: TrackedProjectLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={className}
      onClick={() => posthog.capture("project_link_clicked", { project, destination, url: href })}
    >
      {children}
    </a>
  )
}
