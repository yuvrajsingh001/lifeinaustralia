import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { assertNoPersonalReferralCodes } from "@/lib/referral-policy";
import { AFFILIATE_CATEGORIES, TOPIC_SLUGS, type AffiliateLink, type Article } from "@/lib/types";

const ARTICLES_DIR = path.join(process.cwd(), "content/articles");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function asString(value: unknown, label: string, slug: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${slug}: ${label} must be a non-empty string`);
  }
  return value.trim();
}

function parseAffiliates(value: unknown, slug: string): AffiliateLink[] {
  if (!Array.isArray(value)) {
    throw new Error(`${slug}: affiliateLinks must be a list`);
  }
  return value.map((item, index) => {
    if (!item || typeof item !== "object") {
      throw new Error(`${slug}: affiliateLinks[${index}] is not an object`);
    }
    const record = item as Record<string, unknown>;
    const category = record.category;
    if (typeof category !== "string" || !(AFFILIATE_CATEGORIES as readonly string[]).includes(category)) {
      throw new Error(`${slug}: affiliateLinks[${index}].category must be product, telco, or financial`);
    }
    const url = asString(record.url, `affiliateLinks[${index}].url`, slug);
    if (!url.startsWith("https://")) {
      throw new Error(`${slug}: affiliate URL must be https`);
    }
    new URL(url);
    return {
      label: asString(record.label, `affiliateLinks[${index}].label`, slug),
      url,
      category: category as AffiliateLink["category"],
    };
  });
}

export function parseArticle(slug: string, data: Record<string, unknown>, body: string): Article {
  if (!SLUG.test(slug)) throw new Error(`Invalid article slug: ${slug}`);
  const topic = data.topic;
  if (typeof topic !== "string" || !(TOPIC_SLUGS as readonly string[]).includes(topic)) {
    throw new Error(`${slug}: topic must be one of ${TOPIC_SLUGS.join(", ")}`);
  }
  if (!Array.isArray(data.tags) || data.tags.some((tag) => typeof tag !== "string" || !tag.trim())) {
    throw new Error(`${slug}: tags must be a list of strings`);
  }
  if (typeof data.draft !== "boolean") {
    throw new Error(`${slug}: draft must be true or false`);
  }
  const date = asString(data.date, "date", slug);
  if (!DATE.test(date)) throw new Error(`${slug}: date must be YYYY-MM-DD`);
  const article: Article = {
    slug,
    title: asString(data.title, "title", slug),
    description: asString(data.description, "description", slug),
    date,
    topic: topic as Article["topic"],
    tags: data.tags.map((tag) => tag.trim()),
    affiliateLinks: parseAffiliates(data.affiliateLinks, slug),
    draft: data.draft,
    body: body.trim(),
  };
  if (!article.body) throw new Error(`${slug}: body is empty`);
  assertNoPersonalReferralCodes(article.affiliateLinks.map((link) => link.url));
  return article;
}

export function readArticlesSync(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((file) => file.endsWith(".mdx"));
  const articles = files.map((file) => {
    const slug = file.slice(0, -".mdx".length);
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;
    if (data.date instanceof Date) {
      const iso = data.date.toISOString().slice(0, 10);
      data.date = iso;
    }
    return parseArticle(slug, data, parsed.content);
  });
  return articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export async function readArticles(): Promise<Article[]> {
  "use cache";
  return readArticlesSync();
}

export function publishedArticles(articles: readonly Article[] = readArticlesSync()): Article[] {
  return articles.filter((article) => !article.draft);
}

export function getPublishedArticle(slug: string): Article | undefined {
  return publishedArticles().find((article) => article.slug === slug);
}
