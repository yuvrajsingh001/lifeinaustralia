import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { brisbaneDate } from "@/lib/brisbane-date";
import { assertNoPersonalReferralCodes } from "@/lib/referral-policy";
import { AFFILIATE_CATEGORIES, TOPIC_SLUGS, type AffiliateLink, type Article } from "@/lib/types";

const ARTICLES_DIR = path.join(process.cwd(), "content/articles");
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COVER_FILE = /^\/images\/articles\/[a-z0-9][a-z0-9._-]*\.(?:svg|png|jpe?g|webp)$/;
const COVER_HOST = "images.unsplash.com";

function asString(value: unknown, label: string, slug: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${slug}: ${label} must be a non-empty string`);
  }
  return value.trim();
}

function readOptional(value: unknown, label: string, slug: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${slug}: ${label} must be a non-empty string`);
  }
  return value.trim();
}

function isAllowedCover(value: string): boolean {
  if (COVER_FILE.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === COVER_HOST && url.pathname.length > 1;
  } catch {
    return false;
  }
}

export function parseCoverFields(
  slug: string,
  data: Record<string, unknown>,
): Pick<Article, "coverImage" | "coverAlt" | "coverCredit"> {
  const image = readOptional(data.coverImage, "coverImage", slug);
  const alt = readOptional(data.coverAlt, "coverAlt", slug);
  const credit = readOptional(data.coverCredit, "coverCredit", slug);
  if (!image) {
    if (alt) throw new Error(`${slug}: coverAlt requires coverImage`);
    if (credit) throw new Error(`${slug}: coverCredit requires coverImage`);
    return {};
  }
  if (!isAllowedCover(image)) {
    throw new Error(
      `${slug}: coverImage must be a path /images/articles/<file> (file lives in public/images/articles/) or an https URL on ${COVER_HOST}`,
    );
  }
  if (image.startsWith("/")) {
    const file = path.join(process.cwd(), "public", image);
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      throw new Error(`${slug}: cover image not found at public${image}`);
    }
  }
  if (!alt) throw new Error(`${slug}: coverAlt is required when coverImage is set`);
  return credit ? { coverImage: image, coverAlt: alt, coverCredit: credit } : { coverImage: image, coverAlt: alt };
}

function readUpdated(value: unknown, slug: string, date: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  const updated = value instanceof Date ? value.toISOString().slice(0, 10) : asString(value, "updated", slug);
  if (!DATE.test(updated)) throw new Error(`${slug}: updated must be YYYY-MM-DD`);
  if (updated < date) throw new Error(`${slug}: updated cannot be earlier than date`);
  return updated;
}

function readPublishAt(value: unknown, slug: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  const publishAt = value instanceof Date ? value.toISOString().slice(0, 10) : asString(value, "publishAt", slug);
  if (!DATE.test(publishAt)) throw new Error(`${slug}: publishAt must be YYYY-MM-DD`);
  const [year, month, day] = publishAt.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (utc.getUTCFullYear() !== year || utc.getUTCMonth() !== month - 1 || utc.getUTCDate() !== day) {
    throw new Error(`${slug}: publishAt must be a real calendar date`);
  }
  return publishAt;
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
  const updated = readUpdated(data.updated, slug, date);
  const publishAt = readPublishAt(data.publishAt, slug);
  const article: Article = {
    slug,
    title: asString(data.title, "title", slug),
    description: asString(data.description, "description", slug),
    date,
    ...(updated ? { updated } : {}),
    ...(publishAt ? { publishAt } : {}),
    topic: topic as Article["topic"],
    tags: data.tags.map((tag) => tag.trim()),
    affiliateLinks: parseAffiliates(data.affiliateLinks, slug),
    draft: data.draft,
    ...parseCoverFields(slug, data),
    body: body.trim(),
  };
  if (!article.body) throw new Error(`${slug}: body is empty`);
  assertNoPersonalReferralCodes(article.affiliateLinks.map((link) => link.url));
  return article;
}

export function parseArticleSource(slug: string, raw: string): Article {
  const parsed = matter(raw);
  const data = { ...(parsed.data as Record<string, unknown>) };
  for (const key of ["date", "updated", "publishAt"] as const) {
    const value = data[key];
    if (value instanceof Date) data[key] = value.toISOString().slice(0, 10);
  }
  return parseArticle(slug, data, parsed.content);
}

export function readArticlesSync(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((file) => file.endsWith(".mdx"));
  const articles = files.map((file) =>
    parseArticleSource(file.slice(0, -".mdx".length), fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")),
  );
  return articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export async function readArticles(): Promise<Article[]> {
  "use cache";
  return readArticlesSync();
}

export function articleLastModified(article: Pick<Article, "date" | "updated">): string {
  return article.updated ?? article.date;
}

export function isArticlePublic(article: Pick<Article, "draft" | "publishAt">, now?: Date): boolean {
  if (article.draft) return false;
  if (!article.publishAt) return true;
  if (!now) return false;
  return article.publishAt <= brisbaneDate(now);
}

export function publishedArticles(articles: readonly Article[] = readArticlesSync(), now?: Date): Article[] {
  return articles.filter((article) => isArticlePublic(article, now));
}

export function getPublishedArticle(slug: string, now?: Date): Article | undefined {
  return publishedArticles(readArticlesSync(), now).find((article) => article.slug === slug);
}
