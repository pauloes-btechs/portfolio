// Search indexing guards: sitemap coverage, canonical origin, snippet lengths.
import { test } from "node:test";
import assert from "node:assert/strict";
import { metaDescription, publicPages, SITE_URL } from "../lib/seo.js";
import { publishedProjects } from "../lib/projects.js";
import { roles } from "../lib/data.js";

test("canonical origin is the apex https domain", () => {
  assert.equal(SITE_URL, "https://pauloes.com");
});

test("sitemap lists every public page exactly once", () => {
  const paths = publicPages().map((p) => p.path);
  assert.equal(new Set(paths).size, paths.length, "duplicate path");
  for (const p of ["/", "/story", "/portfolio", "/contact"]) assert.ok(paths.includes(p), p);
  for (const p of publishedProjects()) assert.ok(paths.includes(`/portfolio/${p.slug}`), p.slug);
  for (const r of roles) assert.ok(paths.includes(`/roles/${r.slug}`), r.slug);
  assert.ok(!paths.some((p) => p.startsWith("/api")), "api routes stay out");
  for (const p of publicPages()) assert.match(p.lastModified, /^\d{4}-\d{2}-\d{2}$/);
});

test("meta descriptions are trimmed to snippet length on a word boundary", () => {
  const long = "word ".repeat(80);
  const d = metaDescription(long);
  assert.ok(d.length <= 158, `${d.length}`);
  assert.ok(d.endsWith("…"));
  assert.equal(metaDescription("Short and sweet."), "Short and sweet.");
  for (const p of publishedProjects()) assert.ok(metaDescription(p.summary).length <= 158, p.slug);
});
