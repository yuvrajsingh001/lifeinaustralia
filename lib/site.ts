import { BRAND } from "@/lib/brand";

/** Public name. Pages, metadata, and JSON-LD read it from here. */
export const SITE_NAME = BRAND.name;

/** Intended public origin. Override with NEXT_PUBLIC_SITE_URL if the host changes. */
export const CANONICAL_SITE_URL = "https://lifeinaustralia.com.au";

export const SITE_DESCRIPTION =
  "Practical guides, official resources and useful finds for studying, working and living in Australia. For international students and new arrivals.";

export const OWNER = {
  name: "Yuvraj",
  location: "Brisbane",
  /** Short public byline. Edit these sentences in place. */
  bio: [
    "I’m Yuvraj, an international migrant living in Brisbane. Life in Australia brings together practical information and official resources for people building a life here.",
    "My aim is to make the everyday questions easier to navigate, and to share useful discoveries along the way. Free guides, clearly labelled commercial links and a personal monthly letter are the foundation of this project.",
  ],
} as const;

/**
 * Paid promotion of a financial product can be a licensed activity.
 * Affiliate links with category "financial" stay off the site until this is true.
 */
export const SHOW_FINANCIAL_AFFILIATES = false;

/** Required Amazon Associates wording. Do not paraphrase. */
export const AMAZON_ASSOCIATE_DISCLOSURE =
  "As an Amazon Associate I earn from qualifying purchases";

/**
 * Placeholder until a real contact address is chosen.
 * Shown as text on the privacy page. Do not put a personal student address here.
 */
export const PRIVACY_CONTACT_EMAIL = "ADD-CONTACT-EMAIL@lifeinaustralia.com.au";
=======
/** Shown with every visible article affiliate link. The article checker treats this as the disclosure. */
export const COMMERCIAL_LINKS_DISCLOSURE =
  "These are not official sources. A referral link may earn a commission, which does not change the price you pay.";


/** Day the official-link index was last reviewed. Shown on cards and the homepage. */
export const LAST_CHECKED = "2026-10-24";

export const FINANCE_WARNING_TITLE = "General advice warning";

export const FINANCE_WARNING_BODY =
  "This is general information. It does not take into account your objectives, financial situation, or needs. Life in Australia is not licensed to advise on financial products, tax, or super. Bank accounts, money transfers, and super funds are commercial products. Before you act, read the official page and consider a registered tax agent or a licensed financial adviser.";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const origin = configured.replace(/\/$/, "");
    // Keep existing deployment settings from emitting the redirecting www host.
    if (/^https?:\/\/(?:www\.)?lifeinaustralia\.com\.au$/i.test(origin)) return CANONICAL_SITE_URL;
    return origin;
  }
  return CANONICAL_SITE_URL;
}

/** Absolute URL for a site path. Home is the origin with a trailing slash. */
export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatAuDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthName = months[Number(month) - 1];
  if (!year || !monthName || !day) return iso;
  return `${Number(day)} ${monthName} ${year}`;
}

export function formatAuDateShort(iso: string): string {
  const [year, month, day] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthName = months[Number(month) - 1];
  if (!year || !monthName || !day) return iso;
  return `${Number(day)} ${monthName} ${year}`;
}
