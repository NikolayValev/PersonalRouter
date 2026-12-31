/** The one page-title size used across the site. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-display text-balance text-[1.75rem] uppercase leading-none tracking-[-0.01em] md:text-[2.25rem]">
      {children}
    </h1>
  )
}

/** Section headings on project pages and the resume. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-xl uppercase leading-tight md:text-2xl">{children}</h2>
}
