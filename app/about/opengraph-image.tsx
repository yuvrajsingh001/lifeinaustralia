import { ogContentType, ogImage, ogSize } from "@/lib/og-card";
import { OWNER, SITE_NAME } from "@/lib/site";

export const alt = `About ${OWNER.name} · ${SITE_NAME}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage(`About ${OWNER.name}`, OWNER.location);
}
