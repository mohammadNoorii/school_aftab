import type { MetadataRoute } from "next";
import { NEWS_ARTICLES } from "@/data/schoolData";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aaftab-school-example.ir";
  const staticRoutes = [
    "",
    "/about",
    "/admissions",
    "/admissions/tracking",
    "/programs",
    "/facilities",
    "/staff",
    "/news",
    "/calendar",
    "/gallery",
    "/contact",
    "/faq",
    "/parents/login",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...NEWS_ARTICLES.map((article) => ({
      url: `${base}/news/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
