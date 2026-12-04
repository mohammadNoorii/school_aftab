import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/parents/dashboard", "/parents/tuition", "/parents/teacher-messages"],
    },
    sitemap: "https://aaftab-school-example.ir/sitemap.xml",
  };
}
