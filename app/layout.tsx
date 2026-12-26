import type React from "react"
import type { Metadata } from "next"
import { Archivo_Black, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { PostHogProvider } from "@/components/posthog-provider"
import "@nikolayvalev/design-system/styles/public.css"
import "./globals.css"

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" })
const archivo = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-archivo" })
const jbmono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" })

export const metadata: Metadata = {
  title: "Nikolay Valev",
  description: "Software engineer building full-stack web apps with TypeScript, React, and Next.js.",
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
