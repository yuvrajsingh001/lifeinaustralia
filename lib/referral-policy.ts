/**
 * Personal referral codes for these brands must not be committed.
 * A public homepage with no code parameters is not a violation.
 * Amazon Associate tags are a separate program and are not matched here.
 */
const RESTRICTED_HOST =
  /(^|\.)(?:uber\.com|ubereats\.com|doordash\.com|commbank\.com\.au|anz\.com|anz\.com\.au|westpac\.com\.au|nab\.com\.au|ing\.com\.au|macquarie\.com\.au|bendigobank\.com\.au|suncorp\.com\.au|bankwest\.com\.au|boq\.com\.au|mebank\.com\.au|ubank\.com\.au|up\.com\.au|hsbc\.com\.au|amp\.com\.au|bankofmelbourne\.com\.au|stgeorge\.com\.au|banksa\.com\.au)$/i;

const CODE_PARAM = /refer|invite|promo|affiliate|affid|clickid|^code$|^ref$|partner/i;
const CODE_PATH = /\/(invite|referral|refer)(?:\/|$)/i;

export function findPersonalReferralCode(rawUrl: string): string | null {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return "unparseable URL";
  }

  if (!RESTRICTED_HOST.test(url.hostname)) return null;

  for (const key of url.searchParams.keys()) {
    if (CODE_PARAM.test(key)) return `query:${key}`;
  }

  if (CODE_PATH.test(url.pathname)) return `path:${url.pathname}`;
  return null;
}

export function assertNoPersonalReferralCodes(urls: readonly string[]): void {
  for (const url of urls) {
    const hit = findPersonalReferralCode(url);
    if (hit) {
      throw new Error(`Personal referral code is not allowed (${hit}) in ${url}`);
    }
  }
}
