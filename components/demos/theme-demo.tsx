"use client"

import { useState, type CSSProperties } from "react"
import { getVisionThemeById, visionToCSSVariables } from "@nikolayvalev/design-system"
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/design-system/components"

const themes = ["swiss_international", "synthwave", "museum", "terminal", "solarpunk", "noir", "zen"].flatMap((id) => {
  const theme = getVisionThemeById(id)
  return theme ? [{ name: theme.name, variables: visionToCSSVariables(theme) as CSSProperties }] : []
})

export function ThemeDemo() {
  const [index, setIndex] = useState(1)
  const theme = themes[index]

  return (
    <div
      className="flex h-full min-h-80 items-center justify-center bg-background p-6 text-foreground transition-colors duration-200 motion-reduce:transition-none"
      // The whole demo: a theme is a set of CSS variables.
      style={theme.variables}
    >
      <Card className="w-full max-w-72">
        <CardHeader>
          <CardTitle aria-live="polite">{theme.name}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-start gap-5">
          <p>Same card, same button.</p>
          <Button size="lg" className="whitespace-nowrap" onClick={() => setIndex((index + 1) % themes.length)}>
            Next theme
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
