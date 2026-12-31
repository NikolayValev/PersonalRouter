import { getProject, projects } from "@/lib/projects"
import { shareImage, shareImageSize } from "@/lib/share-image"

export const alt = "The project’s name and what it is"
export const size = shareImageSize
export const contentType = "image/png"

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)!
  return shareImage({ title: project.name, text: project.summary })
}
