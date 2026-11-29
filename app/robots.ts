import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/cart", "/account", "/search"] }], sitemap: "https://www.wowvastra.com/sitemap.xml" };
}
