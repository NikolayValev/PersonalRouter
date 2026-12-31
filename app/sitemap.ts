import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", "/engineering", "/resume", ...projects.map(({ slug }) => `/projects/${slug}`)]
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }))
}
