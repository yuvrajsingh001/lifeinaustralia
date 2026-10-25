import { absoluteUrl, getSiteUrl, OWNER, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import type { Article, TopicQuestion } from "@/lib/types";

export type Crumb = {
  name: string;
  path: string;
};

export function siteGraph() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
        founder: {
          "@type": "Person",
          name: OWNER.name,
          url: absoluteUrl("/about"),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
        inLanguage: "en-AU",
        publisher: { "@id": `${url}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${url}/resources?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(questions: readonly Pick<TopicQuestion, "question" | "answer">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleJsonLd(article: Pick<Article, "slug" | "title" | "description" | "date" | "updated" | "coverImage">) {
  const url = absoluteUrl(`/articles/${article.slug}`);
  const image = article.coverImage
    ? article.coverImage.startsWith("https://")
      ? article.coverImage
      : absoluteUrl(article.coverImage)
    : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    inLanguage: "en-AU",
    mainEntityOfPage: url,
    url,
    ...(image ? { image } : {}),
    author: {
      "@type": "Person",
      name: OWNER.name,
      url: absoluteUrl("/about"),
    },
    publisher: { "@id": `${getSiteUrl()}/#organization` },
    isAccessibleForFree: true,
  };
}
