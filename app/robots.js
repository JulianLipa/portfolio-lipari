import { SITE_URL } from "./lib/seo";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/es/ui-kit", "/en/ui-kit"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
