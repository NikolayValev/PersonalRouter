import type React from "react"
import type { Metadata, Viewport } from "next"
import { Archivo_Black, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { PostHogProvider } from "@/components/posthog-provider"
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site"
import "@nikolayvalev/design-system/styles/public.css"
import "./globals.css"

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })
const archivo = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-archivo" })
const jbmono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Nikolay Valev, software engineer", template: "%s | Nikolay Valev" },
  description: SITE_DESCRIPTION,
  openGraph: { type: "website", siteName: "Nikolay Valev" },
  twitter: { card: "summary_large_image" },
  icons: {
    // The ?v= query busts browser/CDN caches when the icon art changes but the
    // filenames stay the same. Bump it whenever the monogram is updated.
    icon: [
      {
        url: "/icon-light-32x32.png?v=2",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png?v=2",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg?v=2",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png?v=2",
  },
}

/** Colors the browser's own bars to match the page. Same values as --paper. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1efe9" },
    { media: "(prefers-color-scheme: dark)", color: "#141311" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${space.variable} ${archivo.variable} ${jbmono.variable}`}>
      <body className="antialiased">
        <PostHogProvider>
          {children}
          <Analytics />
        </PostHogProvider>
      </body>
    </html>
  )
}
