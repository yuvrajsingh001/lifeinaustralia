import { getPublishedArticle } from "@/lib/articles";
import { publishingInstant } from "@/lib/publishing-instant";
import { ogContentType, ogImage, ogSize } from "@/lib/og-card";
import { SITE_NAME } from "@/lib/site";

export const alt = `Guide · ${SITE_NAME}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getPublishedArticle(slug, await publishingInstant());
  return ogImage(article?.title ?? "Guide", SITE_NAME);
}
