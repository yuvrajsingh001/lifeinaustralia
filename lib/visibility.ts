import { SHOW_FINANCIAL_AFFILIATES } from "@/lib/site";
import type { LinkCategory, ResourceLink } from "@/lib/types";

export type VisibilityOptions = {
  showFinancialAffiliates?: boolean;
};

function showFinancial(options?: VisibilityOptions): boolean {
  return options?.showFinancialAffiliates ?? SHOW_FINANCIAL_AFFILIATES;
}

/** Financial-category affiliate links are hidden unless the config flag is on. */
export function isLinkVisible(link: ResourceLink, options?: VisibilityOptions): boolean {
  if (link.referral && link.category === "financial" && !showFinancial(options)) return false;
  return true;
}

export function isAffiliateVisible(
  link: { category: LinkCategory },
  options?: VisibilityOptions,
): boolean {
  if (link.category === "financial" && !showFinancial(options)) return false;
  return true;
}
