import { SITE_URL, publicPages } from "../lib/seo";

export default function sitemap() {
  return publicPages().map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
    lastModified: p.lastModified,
    changeFrequency: p.path === "/" ? "weekly" : "monthly",
    priority: p.priority,
  }));
}
