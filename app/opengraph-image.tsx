import { ogContentType, ogImage, ogSize } from "@/lib/og-card";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — Study, work and everyday life.`;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return ogImage("Find your feet. Make a life.", "Study · Work · Live");
}
