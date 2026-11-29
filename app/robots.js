import { siteUrl } from "../lib/site-config";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/prep",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
