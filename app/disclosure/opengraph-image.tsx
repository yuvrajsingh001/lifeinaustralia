import { ogContentType, ogImage, ogSize } from "@/lib/og-card";
import { SITE_NAME } from "@/lib/site";

export const alt = `Affiliate disclosure · ${SITE_NAME}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Affiliate disclosure", SITE_NAME);
}
