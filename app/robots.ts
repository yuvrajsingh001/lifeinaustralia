import type { MetadataRoute } from "next";
import { ROBOTS_DISALLOW, SEARCH_BOTS } from "@/lib/crawlers";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const disallow = [...ROBOTS_DISALLOW];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
