import { describe, expect, it } from "vitest";
import {
  classifyLinkResult,
  externalUrls,
  looksSponsored,
  reviewCommercialLinks,
} from "@/lib/article-check";
import { COMMERCIAL_LINKS_DISCLOSURE } from "@/lib/site";

const article = {
  body: "Read the [ATO](https://www.ato.gov.au/individuals) page.",
  affiliateLinks: [],
};

describe("article link checks", () => {
  it("collects external URLs and ignores the trailing punctuation", () => {
    expect(externalUrls("See https://www.ato.gov.au/a. Then <https://my.gov.au/>.")).toEqual([
      "https://www.ato.gov.au/a",
      "https://my.gov.au/",
    ]);
  });

  it("treats affiliate parameters and known hosts as sponsored", () => {
    expect(looksSponsored("https://www.amazon.com.au/?tag=example-22")).toBe(true);
    expect(looksSponsored("https://amzn.to/abc")).toBe(true);
    expect(looksSponsored("https://www.ato.gov.au/individuals-and-families")).toBe(false);
    expect(looksSponsored("https://shop.example/?utm_medium=affiliate")).toBe(true);
  });

  it("fails on 404, 410, and DNS, and warns on bot blocks", () => {
    expect(classifyLinkResult({ status: 200 })).toBe("ok");
    expect(classifyLinkResult({ status: 301 })).toBe("ok");
    expect(classifyLinkResult({ status: 404 })).toBe("fail");
    expect(classifyLinkResult({ status: 410 })).toBe("fail");
    expect(classifyLinkResult({ errorCode: "ENOTFOUND" })).toBe("fail");
    expect(classifyLinkResult({ errorCode: "EAI_AGAIN" })).toBe("fail");
    expect(classifyLinkResult({ status: 403 })).toBe("warn");
    expect(classifyLinkResult({ status: 429 })).toBe("warn");
    expect(classifyLinkResult({ errorCode: "TIMEOUT" })).toBe("warn");
    expect(classifyLinkResult({ status: 500 })).toBe("warn");
  });

  it("accepts a visible affiliate because the page discloses it", () => {
    const review = reviewCommercialLinks({
      body: article.body,
      affiliateLinks: [{ label: "Amazon Australia", url: "https://www.amazon.com.au/", category: "product" }],
    });
    expect(review.failures).toEqual([]);
    expect(review.notes.some((note) => note.includes(COMMERCIAL_LINKS_DISCLOSURE))).toBe(true);
  });

  it("fails a sponsored body link that is not disclosed", () => {
    const review = reviewCommercialLinks({
      body: "Buy it at [Amazon](https://www.amazon.com.au/dp/example?tag=example-22).",
      affiliateLinks: [],
    });
    expect(review.failures).toHaveLength(1);
    expect(review.failures[0]).toContain("tag=example-22");
  });

  it("accepts a sponsored body link when the article discloses it", () => {
    const review = reviewCommercialLinks({
      body: "This referral link may earn a commission: https://www.amazon.com.au/?tag=example-22",
      affiliateLinks: [],
    });
    expect(review.failures).toEqual([]);
  });
});
