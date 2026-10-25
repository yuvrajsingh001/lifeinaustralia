/** Public name. Pages, metadata, and JSON-LD read it from here. */
export const SITE_NAME = "NewToAus";

/** Intended public origin. Override with NEXT_PUBLIC_SITE_URL if the host changes. */
export const CANONICAL_SITE_URL = "https://newtoaus.com.au";

export const SITE_DESCRIPTION =
  "An index of official Australian pages for international students and new migrants. Visas, tax, rent, health, and work — no calculators and no advice.";

export const OWNER = {
  name: "Yuvraj",
  location: "Brisbane",
  /** Short public byline. Edit these sentences in place. */
  bio: [
    "Yuvraj keeps NewToAus from Brisbane. He lives here as an international migrant, and the notes on this site start from that experience plus the official pages linked throughout.",
    "This byline is deliberately short. Replace it with your own wording when you want to. Do not add claims about licences, visa outcomes, or personal advice.",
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

/** Day the official-link index was last reviewed. Shown on cards and the homepage. */
export const LAST_CHECKED = "2026-10-24";

export const FINANCE_WARNING_TITLE = "General advice warning";

export const FINANCE_WARNING_BODY =
  "This is general information. It does not take into account your objectives, financial situation, or needs. NewToAus is not licensed to advise on financial products, tax, or super. Bank accounts, money transfers, and super funds are commercial products. Before you act, read the official page and consider a registered tax agent or a licensed financial adviser.";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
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
