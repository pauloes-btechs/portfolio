// Search metadata helpers: one canonical origin, snippet-length descriptions,
// and the public page list shared by the sitemap and its test.
import { site, roles, extraWork } from "./data.js";
import { publishedProjects } from "./projects.js";

export const SITE_URL = site.url; // apex is primary; www 308s here

/** Trim to a Google-snippet-sized description (<= max chars) on a word boundary. */
export function metaDescription(text, max = 158) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—–-]+$/, "") + "…";
}

/** Every public, indexable path with a last-modified date. */
export function publicPages(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const latest = publishedProjects().reduce((d, p) => ((p.dates.end || p.dates.start) > d ? p.dates.end || p.dates.start : d), "2000-01-01");
  return [
    { path: "/", lastModified: today, priority: 1.0 },
    { path: "/story", lastModified: latest, priority: 0.8 },
    { path: "/portfolio", lastModified: latest, priority: 0.9 },
    { path: "/contact", lastModified: latest, priority: 0.5 },
    ...publishedProjects().map((p) => ({ path: `/portfolio/${p.slug}`, lastModified: p.dates.end || p.dates.start, priority: 0.7 })),
    ...[...roles, ...extraWork].map((r) => ({ path: `/roles/${r.slug}`, lastModified: latest, priority: 0.6 })),
  ];
}
