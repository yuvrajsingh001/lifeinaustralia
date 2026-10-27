import { topics } from "@/content/topics";
import { communityTools } from "@/content/tools";
import { publishedArticles, readArticles } from "@/lib/articles";
import { getVisibleLinks } from "@/lib/links";
import type { SearchEntry } from "@/lib/search";

export async function getSearchEntries(): Promise<SearchEntry[]> {
  "use cache";
  const articles = publishedArticles(await readArticles());
  const entries: SearchEntry[] = [
    ...topics.map((topic): SearchEntry => ({ id: `topic-${topic.slug}`, title: topic.title, description: topic.description, href: `/topics/${topic.slug}`, kind: "Topic", keywords: `${topic.navTitle} ${topic.intro.join(" ")}` })),
    ...articles.map((article): SearchEntry => ({ id: `article-${article.slug}`, title: article.title, description: article.description, href: `/articles/${article.slug}`, kind: "Guide", keywords: `${article.topic} ${article.tags.join(" ")}` })),
    ...getVisibleLinks().map((link): SearchEntry => ({ id: `resource-${link.id}`, title: link.title, description: link.summary, href: link.url, kind: "Resource", keywords: `${link.source} ${link.group} ${topics.find((topic) => topic.slug === link.topic)?.title ?? link.topic}`, referral: Boolean(link.referral) })),
    ...communityTools.map((tool): SearchEntry => ({ id: `tool-${tool.id}`, title: tool.title, description: tool.description, href: tool.href, kind: "Tool", keywords: `${tool.provider} ${tool.topics.join(" ")}` })),
  ];
  return entries;
}

