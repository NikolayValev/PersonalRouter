const links = [
  { label: "GitHub ↗", href: "https://github.com/nikolayvalev", external: true },
  { label: "LinkedIn ↗", href: "https://linkedin.com/in/nikolayvalev", external: true },
  { label: "hello@nikolayvalev.com", href: "mailto:hello@nikolayvalev.com", external: false },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="print:hidden mx-auto w-full max-w-6xl px-4 pb-8 md:px-8">
      <div className="flex flex-col gap-3 border-t-2 border-border pt-5 text-sm sm:flex-row-reverse sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-1 font-medium">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4 sm:min-h-0"
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {link.label}
            </a>
          ))}
        </div>
        <p>© {year} Nikolay Valev</p>
      </div>
    </footer>
  )
}
