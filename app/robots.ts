import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ekanshkothiyal.com/sitemap.xml",
    host: "https://ekanshkothiyal.com",
  };
}
