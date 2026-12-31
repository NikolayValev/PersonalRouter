import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const shareImageSize = { width: 1200, height: 630 }

const font = (file: string) => readFile(join(process.cwd(), "assets/og", file))

/** The preview shown when a page is shared: a title and a line, in the site's look. */
export async function shareImage({ title, text }: { title: string; text: string }) {
  const [display, body] = await Promise.all([
    font("archivo-black-latin-400-normal.woff"),
    font("space-grotesk-latin-500-normal.woff"),
  ])

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f1efe9", padding: 64 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 56,
            background: "#ffffff",
            color: "#111111",
            border: "4px solid #111111",
            boxShadow: "12px 12px 0 #111111",
            fontFamily: "Space Grotesk",
          }}
        >
          <div style={{ width: 56, height: 56, background: "#ffd23f", border: "4px solid #111111" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ fontFamily: "Archivo Black", fontSize: 84, lineHeight: 1, textTransform: "uppercase" }}>{title}</div>
            <div style={{ fontSize: 38, lineHeight: 1.35, color: "#4a4740" }}>{text}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Archivo Black", data: display, weight: 400 },
        { name: "Space Grotesk", data: body, weight: 500 },
      ],
    },
  )
}
