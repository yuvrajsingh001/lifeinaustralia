/**
 * Placeholder name. The public name is not final.
 * Rename the site by changing this constant only — pages read it from here.
 */
export const SITE_NAME = "Quay";

export const SITE_DESCRIPTION =
  "An index of official Australian pages for international students and new migrants. Visas, tax, rent, health, and work — no calculators and no advice.";

export const OWNER = {
  name: "Yuvraj",
  location: "Brisbane",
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
  "This is general information. It does not take into account your objectives, financial situation, or needs. Quay is not licensed to advise on financial products, tax, or super. Bank accounts, money transfers, and super funds are commercial products. Before you act, read the official page and consider a registered tax agent or a licensed financial adviser.";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/^https?:\/\//, "")}`;
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "")}`;
  return "http://127.0.0.1:3847";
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
