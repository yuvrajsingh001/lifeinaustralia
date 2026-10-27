import { AMAZON_ASSOCIATE_DISCLOSURE, COMMERCIAL_LINKS_DISCLOSURE } from "@/lib/site";
import type { AffiliateLink, Article } from "@/lib/types";
import { canonicalUrl } from "@/lib/urls";
import { isAffiliateVisible } from "@/lib/visibility";

const URL_PATTERN = /https?:\/\/[^\s)>\]]+/g;

const SPONSORED_HOST =
  /(^|\.)(?:amzn\.to|shareasale\.com|awin1\.com|impact\.com|anrdoezrs\.net|dpbolvw\.net|tkqlhce\.com|jdoqocy\.com|kqzyfj\.com|linksynergy\.com|skimresources\.com|rstyle\.me|prf\.hn)$/i;

const SPONSORED_PARAM =
  /^(?:tag|ascsubtag|aff|affid|affiliate|affiliate_id|affiliateid|irclickid|irgwc|clickid|click_id)$/i;

const BODY_DISCLOSURE =
  /as an amazon associate i earn from qualifying purchases|\baffiliate disclosure\b|\breferral link\b|may earn a commission|\bsponsored\b/i;

export type LinkVerdict = "ok" | "warn" | "fail";

export function externalUrls(markdown: string): string[] {
  const urls = new Set<string>();
  for (const match of markdown.matchAll(URL_PATTERN)) {
    const candidate = match[0].replace(/[.,;:!?]+$/, "");
    try {
      const url = new URL(candidate);
      if (url.protocol !== "http:" && url.protocol !== "https:") continue;
      urls.add(url.toString());
    } catch {
      // Leave unparseable text for the frontmatter parser to reject when it is a field.
    }
  }
  return [...urls];
}

export function looksSponsored(rawUrl: string): boolean {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return false;
  }
  if (SPONSORED_HOST.test(url.hostname)) return true;
  for (const key of url.searchParams.keys()) {
    if (SPONSORED_PARAM.test(key)) return true;
  }
  const medium = url.searchParams.get("utm_medium");
  return medium !== null && /affiliate|cpc|paid/i.test(medium);
}

export function classifyLinkResult(result: { status?: number; errorCode?: string }): LinkVerdict {
  const code = result.errorCode;
  if (code === "ENOTFOUND" || code === "EAI_AGAIN" || code === "ENODATA") return "fail";
  const status = result.status;
  if (status === undefined) return "warn";
  if (status === 404 || status === 410) return "fail";
  if (status === 401 || status === 403 || status === 429 || status === 503 || status === 999) return "warn";
  if (status >= 200 && status < 400) return "ok";
  return "warn";
}

export function linkFailureReason(result: { status?: number; errorCode?: string }): string {
  if (result.status === 404 || result.status === 410) return `HTTP ${result.status}`;
  if (result.errorCode) return `DNS failure (${result.errorCode})`;
  return "link check failed";
}

export function linkWarningReason(result: { status?: number; errorCode?: string }): string {
  if (result.status === 403 || result.status === 401) return `HTTP ${result.status}, treated as a bot block`;
  if (result.status === 429) return "HTTP 429, treated as a rate limit";
  if (result.status === 503 || result.status === 999) return `HTTP ${result.status}, treated as a temporary block`;
  if (result.errorCode) return `request failed (${result.errorCode}), not a confirmed dead link`;
  if (result.status) return `HTTP ${result.status}, not a confirmed dead link`;
  return "request failed, not a confirmed dead link";
}

export type CommercialReview = {
  notes: string[];
  failures: string[];
};

function sameUrl(left: string, right: string): boolean {
  try {
    return canonicalUrl(left) === canonicalUrl(right);
  } catch {
    return left === right;
  }
}

function bodyDiscloses(body: string): boolean {
  return (
    body.includes(AMAZON_ASSOCIATE_DISCLOSURE) ||
    body.includes(COMMERCIAL_LINKS_DISCLOSURE) ||
    BODY_DISCLOSURE.test(body)
  );
}

/**
 * Visible affiliate links are disclosed by the commercial-links block on the article page.
 * A sponsored-looking URL in the body is a failure unless that block covers it or the body says so.
 */
export function reviewCommercialLinks(
  article: Pick<Article, "affiliateLinks" | "body">,
): CommercialReview {
  const notes: string[] = [];
  const failures: string[] = [];
  const disclosedInBody = bodyDiscloses(article.body);

  for (const link of article.affiliateLinks) {
    if (isAffiliateVisible(link)) {
      notes.push(
        `Affiliate “${link.label}” (${link.url}) is disclosed by the commercial-links block: “${COMMERCIAL_LINKS_DISCLOSURE}”`,
      );
    } else {
      notes.push(
        `Affiliate “${link.label}” (${link.url}) is a financial link and is not rendered while financial affiliates are hidden.`,
      );
    }
  }

  for (const url of externalUrls(article.body)) {
    if (!looksSponsored(url)) continue;
    const listed = article.affiliateLinks.find((link) => sameUrl(link.url, url));
    if (listed && isAffiliateVisible(listed)) continue;
    if (listed && !isAffiliateVisible(listed)) {
      notes.push(`${url} looks sponsored and matches a hidden financial affiliate, so the page does not render it.`);
      continue;
    }
    if (disclosedInBody) {
      notes.push(`${url} looks sponsored, and the article body includes a disclosure.`);
      continue;
    }
    failures.push(
      `${url} looks sponsored and is not in affiliateLinks. Add it as an affiliate link, or disclose it in the article.`,
    );
  }

  if (article.affiliateLinks.length === 0 && failures.length === 0) {
    notes.push("No affiliate links, and no sponsored-looking URLs.");
  }

  return { notes, failures };
}

export function affiliateUrls(links: readonly AffiliateLink[]): string[] {
  return links.map((link) => link.url);
}
