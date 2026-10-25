import { ogContentType, ogImage, ogSize } from "@/lib/og-card";
import { SITE_NAME } from "@/lib/site";

export const alt = `Contact · ${SITE_NAME}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage("Contact", SITE_NAME);
}
