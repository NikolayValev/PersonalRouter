import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"

const nav = [
  { href: "/work", label: "Work", match: "/work" },
  { href: "/engineering", label: "Engineering", match: "/engineering" },
  { href: "/resume", label: "Resume", match: "/resume" },
]

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-8 md:pt-8 print:hidden">
      <div className="flex items-center justify-between gap-1 border-2 border-border bg-card py-1 pl-4 pr-1.5 sm:pl-5">
        <Link href="/" aria-label="Nikolay Valev, home" className="font-display -ml-2 inline-flex min-h-11 items-center px-2 text-base sm:text-lg">
          <span aria-hidden className="sm:hidden">
            NV
          </span>
          <span aria-hidden className="hidden sm:inline">
            NIKOLAY VALEV
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center text-[0.9375rem] font-medium">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current === item.match ? "page" : undefined}
              className={`inline-flex min-h-11 items-center px-2 min-[360px]:px-2.5 sm:px-3.5 ${
                current === item.match ? "wb-link" : "hover:underline hover:underline-offset-4"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/nikolayvalev"
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-11 items-center px-3.5 hover:underline hover:underline-offset-4 sm:inline-flex"
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  )
}

/** Header, a centered main column, and the footer. */
export function PageShell({ current, children }: { current?: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#main"
        className="wb-btn sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader current={current} />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12 print:max-w-none print:p-0">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
