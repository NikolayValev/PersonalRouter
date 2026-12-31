import { shareImage, shareImageSize } from "@/lib/share-image"

export const alt = "Nikolay Valev, software engineer in the New York area"
export const size = shareImageSize
export const contentType = "image/png"

export default function Image() {
  return shareImage({ title: "Nikolay Valev", text: "Software engineer in the New York area" })
}
