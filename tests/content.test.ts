import { describe, expect, it } from "vitest";
import { links } from "@/content/links";
import { topics } from "@/content/topics";
import { isArticlePublic, parseArticle, publishedArticles, readArticlesSync } from "@/lib/articles";
import { brisbaneDate } from "@/lib/brisbane-date";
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
    expect(sample?.coverImage).toBe("/images/articles/first-fortnight.svg");
    expect(sample?.coverAlt).toBe(
      "A timber pier and a small ferry on a river, with a dashed path along the bank.",
    );
    expect(sample?.coverCredit).toBe("Original illustration for Life in Australia");
    expect(sample?.updated).toBeUndefined();
    expect(all.find((article) => article.slug === "draft-pipeline-fixture")?.coverImage).toBeUndefined();
    expect(sample?.affiliateLinks.map((link) => link.category).sort()).toEqual(["financial", "product"]);
    const visible = sample?.affiliateLinks.filter((link) => isAffiliateVisible(link)) ?? [];
    expect(visible.map((link) => link.label)).toEqual(["Amazon Australia"]);
  });
});

describe("article covers", () => {
  const base = {
    title: "A note",
    description: "One sentence.",
    date: "2026-10-24",
    topic: "jobs",
    tags: ["note"],
    affiliateLinks: [],
    draft: true,
  };

  it("accepts a local cover and an Unsplash cover", () => {
    const local = parseArticle(
      "cover-local",
      {
        ...base,
        coverImage: "/images/articles/first-fortnight.svg",
        coverAlt: "A river map",
      },
      "Body copy.",
    );
    expect(local.coverImage).toBe("/images/articles/first-fortnight.svg");
    expect(local.coverCredit).toBeUndefined();

    const remote = parseArticle(
      "cover-remote",
      {
        ...base,
        coverImage: "https://images.unsplash.com/photo-1500000000000",
        coverAlt: "A harbour at dusk",
        coverCredit: "Photo by A. Photographer on Unsplash",
      },
      "Body copy.",
    );
    expect(remote.coverCredit).toBe("Photo by A. Photographer on Unsplash");
  });

  it("keeps updated optional and rejects a blank or earlier date", () => {
    expect(parseArticle("updated-omit", base, "Body copy.").updated).toBeUndefined();
    expect(parseArticle("updated-later", { ...base, updated: "2026-10-25" }, "Body copy.").updated).toBe("2026-10-25");
    expect(() => parseArticle("updated-blank", { ...base, updated: " " }, "Body copy.")).toThrow(/updated/);
    expect(() => parseArticle("updated-early", { ...base, updated: "2026-01-01" }, "Body copy.")).toThrow(/earlier/);
  });

  it("hides a future publishAt until that date in Brisbane", () => {
    const eveningBefore = new Date("2026-11-01T13:30:00.000Z");
    const justAfterMidnight = new Date("2026-11-01T14:30:00.000Z");
    expect(brisbaneDate(eveningBefore)).toBe("2026-11-01");
    expect(brisbaneDate(justAfterMidnight)).toBe("2026-11-02");

    const scheduled = parseArticle(
      "publish-at-note",
      { ...base, draft: false, publishAt: "2026-11-02" },
      "Body copy.",
    );
    expect(scheduled.publishAt).toBe("2026-11-02");
    expect(isArticlePublic(scheduled, eveningBefore)).toBe(false);
    expect(isArticlePublic(scheduled, justAfterMidnight)).toBe(true);
    expect(publishedArticles([scheduled], eveningBefore)).toEqual([]);
    expect(publishedArticles([scheduled], justAfterMidnight).map((article) => article.slug)).toEqual(["publish-at-note"]);

    const open = parseArticle("publish-at-open", { ...base, draft: false }, "Body copy.");
    expect(open.publishAt).toBeUndefined();
    expect(isArticlePublic(open, eveningBefore)).toBe(true);

    const stillDraft = parseArticle(
      "publish-at-draft",
      { ...base, draft: true, publishAt: "2020-01-01" },
      "Body copy.",
    );
    expect(isArticlePublic(stillDraft, justAfterMidnight)).toBe(false);
    expect(() => parseArticle("publish-at-blank", { ...base, publishAt: " " }, "Body copy.")).toThrow(/publishAt/);
    expect(() => parseArticle("publish-at-bad", { ...base, publishAt: "2026-02-31" }, "Body copy.")).toThrow(
      /real calendar date/,
    );
  });

  it("requires alt text with a cover and rejects other hosts", () => {
    expect(() =>
      parseArticle("cover-no-alt", { ...base, coverImage: "/images/articles/first-fortnight.svg" }, "Body copy."),
    ).toThrow(/coverAlt is required/);
    expect(() => parseArticle("cover-credit-only", { ...base, coverCredit: "Someone" }, "Body copy.")).toThrow(
      /coverCredit requires coverImage/,
    );
    expect(() =>
      parseArticle(
        "cover-bad-host",
        { ...base, coverImage: "https://example.com/photo.jpg", coverAlt: "A photo" },
        "Body copy.",
      ),
    ).toThrow(/images\.unsplash\.com/);
    expect(() =>
      parseArticle(
        "cover-missing",
        { ...base, coverImage: "/images/articles/missing-file.svg", coverAlt: "Missing" },
        "Body copy.",
      ),
    ).toThrow(/not found/);
  });
});

describe("Amazon disclosure wording", () => {
  it("is the exact Associates sentence", () => {
    expect(AMAZON_ASSOCIATE_DISCLOSURE).toBe("As an Amazon Associate I earn from qualifying purchases");
  });
});
