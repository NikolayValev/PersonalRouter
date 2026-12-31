/** The one page-title size used across the site. */
export function PageTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h1 id={id} className="font-display text-[1.75rem] uppercase leading-none tracking-[-0.01em] md:text-[2.25rem]">
      {children}
    </h1>
  )
}
