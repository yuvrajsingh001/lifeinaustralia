import { getTopic } from "@/lib/links";
import { ogContentType, ogImage, ogSize } from "@/lib/og-card";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} topic`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  return ogImage(topic?.title ?? "Topic", topic?.navTitle ?? SITE_NAME);
}
