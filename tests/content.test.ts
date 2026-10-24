import { describe, expect, it } from "vitest";
import { links } from "@/content/links";
import { topics } from "@/content/topics";
import { publishedArticles, readArticlesSync } from "@/lib/articles";
import { getVisibleLinks, isHiddenFinancialHref, validateLinkData } from "@/lib/links";
import { findPersonalReferralCode } from "@/lib/referral-policy";
import { AMAZON_ASSOCIATE_DISCLOSURE, SHOW_FINANCIAL_AFFILIATES } from "@/lib/site";
import { FINANCE_TOPIC_SLUGS, LINK_CATEGORIES } from "@/lib/types";
import { isAffiliateVisible, isLinkVisible } from "@/lib/visibility";

describe("link data", () => {
  it("validates the published index", () => {
    expect(() => validateLinkData()).not.toThrow();
  });

  it("gives every link a known category and an https URL", () => {
    for (const link of links) {
      expect(LINK_CATEGORIES).toContain(link.category);
      expect(link.url.startsWith("https://")).toBe(true);
    }
  });

  it("keeps financial affiliate links hidden unless the flag is on", () => {
    expect(SHOW_FINANCIAL_AFFILIATES).toBe(false);
    const hidden = links.filter((link) => link.referral && link.category === "financial");
    expect(hidden.map((link) => link.id)).toContain("wise-au");
    expect(getVisibleLinks().some((link) => link.id === "wise-au")).toBe(false);
    expect(isLinkVisible(hidden[0], { showFinancialAffiliates: true })).toBe(true);
    expect(isAffiliateVisible({ category: "financial" })).toBe(false);
    expect(isAffiliateVisible({ category: "financial" }, { showFinancialAffiliates: true })).toBe(true);
    expect(isAffiliateVisible({ category: "product" })).toBe(true);
    expect(isHiddenFinancialHref("https://wise.com/au/")).toBe(true);
  });

  it("marks banking and tax, including money transfers, as finance pages", () => {
    expect(topics.filter((topic) => topic.finance).map((topic) => topic.slug).sort()).toEqual(
      [...FINANCE_TOPIC_SLUGS].sort(),
    );
    expect(topics.find((topic) => topic.slug === "banking")?.title.toLowerCase()).toContain("money transfer");
  });

  it("ships Amazon and Wise without a referral code in the URL", () => {
    expect(links.find((link) => link.id === "amazon-au")?.url).toBe("https://www.amazon.com.au/");
    expect(links.find((link) => link.id === "wise-au")?.url).toBe("https://wise.com/au/");
    expect(links.find((link) => link.id === "amazon-au")?.category).toBe("product");
    expect(links.find((link) => link.id === "amazon-au")?.referral).toBe(true);
  });
});

describe("personal referral codes", () => {
  it("rejects codes on Uber, Uber Eats, DoorDash, and banks", () => {
    const banned = [
      "https://www.ubereats.com/au?ref=FRIEND",
      "https://www.uber.com/invite/abc",
      "https://www.doordash.com/en-AU?code=123",
      "https://www.commbank.com.au/banking?referralCode=xyz",
      "https://www.anz.com.au/personal/?promo=welcome",
      "https://www.westpac.com.au/invite/abc",
      "https://www.nab.com.au/?affiliate=1",
    ];
    for (const url of banned) {
      expect(findPersonalReferralCode(url)).not.toBeNull();
    }
  });

  it("allows a plain public URL and an Amazon associate tag", () => {
    expect(findPersonalReferralCode("https://www.ubereats.com/au")).toBeNull();
    expect(findPersonalReferralCode("https://www.amazon.com.au/?tag=example-22")).toBeNull();
    for (const link of links) {
      expect(findPersonalReferralCode(link.url)).toBeNull();
    }
  });

  it("does not currently link Uber, Uber Eats, DoorDash, or a bank", () => {
    const hosts = links.map((link) => new URL(link.url).hostname);
    expect(hosts.some((host) => /uber\.com$|ubereats\.com$|doordash\.com$/.test(host))).toBe(false);
    expect(hosts.some((host) => /commbank|anz\.com|westpac|nab\.com\.au/.test(host))).toBe(false);
  });
});

describe("articles", () => {
  it("keeps drafts out of the published list and marks the sample", () => {
    const all = readArticlesSync();
    expect(all.some((article) => article.draft && article.slug === "draft-pipeline-fixture")).toBe(true);
    const published = publishedArticles(all);
    expect(published.some((article) => article.draft)).toBe(false);
    const sample = published.find((article) => article.tags.includes("sample"));
    expect(sample?.slug).toBe("first-fortnight-brisbane");
    expect(sample?.affiliateLinks.map((link) => link.category).sort()).toEqual(["financial", "product"]);
    const visible = sample?.affiliateLinks.filter((link) => isAffiliateVisible(link)) ?? [];
    expect(visible.map((link) => link.label)).toEqual(["Amazon Australia"]);
  });
});

describe("Amazon disclosure wording", () => {
  it("is the exact Associates sentence", () => {
    expect(AMAZON_ASSOCIATE_DISCLOSURE).toBe("As an Amazon Associate I earn from qualifying purchases");
  });
});
