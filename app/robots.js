import { SITE_URL } from "../lib/seo";

export default function robots() {
  // Preview deployments (*.vercel.app branch URLs) must never be indexed.
  if (process.env.VERCEL_ENV === "preview") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
