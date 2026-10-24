import type { MetadataRoute } from "next";
import { publishedArticles, readArticles } from "@/lib/articles";
import { topics } from "@/content/topics";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const updated = "2026-10-24";
  const staticPaths = ["", "/articles", "/disclaimer", "/disclosure", "/privacy"];
  const urls: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: updated,
    changeFrequency: path === "" || path === "/articles" ? "weekly" : "yearly",
    priority: path === "" ? 1 : 0.6,
  }));

  for (const topic of topics) {
    urls.push({
      url: `${siteUrl}/topics/${topic.slug}`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const article of publishedArticles(await readArticles())) {
    urls.push({
      url: `${siteUrl}/articles/${article.slug}`,
      lastModified: article.date,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  return urls;
}
