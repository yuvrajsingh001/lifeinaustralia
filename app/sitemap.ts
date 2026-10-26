import type { MetadataRoute } from "next";
import { articleLastModified, publishedArticles, readArticles } from "@/lib/articles";
import { publishingInstant } from "@/lib/publishing-instant";
import { topics } from "@/content/topics";
import { STATIC_PATHS } from "@/lib/routes";
import { absoluteUrl, LAST_CHECKED } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: LAST_CHECKED,
    changeFrequency: path === "/" || path === "/articles" ? "weekly" : "yearly",
    priority: path === "/" ? 1 : path === "/articles" ? 0.7 : 0.4,
  }));

  for (const topic of topics) {
    urls.push({
      url: absoluteUrl(`/topics/${topic.slug}`),
      lastModified: LAST_CHECKED,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const article of publishedArticles(await readArticles(), await publishingInstant())) {
    urls.push({
      url: absoluteUrl(`/articles/${article.slug}`),
      lastModified: articleLastModified(article),
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  return urls;
}
