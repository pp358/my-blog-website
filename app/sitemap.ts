import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { getCategories } from "@/lib/categories";
import { locales, withLocale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about/", "/contact/", "/privacy/", "/terms/", "/disclaimer/", "/editorial-policy/"];
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: absoluteUrl(withLocale(lang, path)),
        lastModified: new Date(),
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1 : 0.4,
      });
    }
    for (const category of getCategories(lang)) {
      entries.push({
        url: absoluteUrl(category.href),
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    for (const article of getAllArticles(lang)) {
      entries.push({
        url: absoluteUrl(article.href),
        lastModified: new Date(`${article.updatedAt}T00:00:00.000Z`),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
