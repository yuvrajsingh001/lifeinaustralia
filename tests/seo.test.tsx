import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GET as indexNowKey } from "@/app/indexnow.txt/route";
import { GET as llmsTxt } from "@/app/llms.txt/route";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import TopicPage from "@/app/topics/[slug]/page";
import { ArticleByline } from "@/components/article-byline";
import { getTopicGuide } from "@/content/topic-guides";
import { articleLastModified, publishedArticles, readArticlesSync } from "@/lib/articles";
import { ROBOTS_DISALLOW, SEARCH_BOTS } from "@/lib/crawlers";
import { getVisibleLinks } from "@/lib/links";
import { STATIC_PATHS } from "@/lib/routes";
import { absoluteUrl, CANONICAL_SITE_URL, getSiteUrl, LAST_CHECKED, SITE_NAME } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, siteGraph } from "@/lib/structured-data";
import { topics } from "@/content/topics";
import { brisbaneDate } from "@/lib/brisbane-date";
import { absoluteUrls, brisbaneDate as indexNowBrisbaneDate, isDraftMarkdown, isUnpublishedMarkdown, urlsForChangedPaths } from "../scripts/indexnow-map.mjs";

vi.mock("next/link", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ href, children, ...props }: { href: string; children: ReactNode }) =>
      createElement("a", { href, ...props }, children),
  };
});

describe("robots", () => {
  it("normalises the public www origin and advertises the working resource search", () => {
    const previous = process.env.NEXT_PUBLIC_SITE_URL;
    try {
      process.env.NEXT_PUBLIC_SITE_URL = "https://www.lifeinaustralia.com.au/";
      expect(getSiteUrl()).toBe("https://lifeinaustralia.com.au");
      const website = siteGraph()["@graph"].find(item => item["@type"] === "WebSite");
      expect(website?.potentialAction?.target).toBe("https://lifeinaustralia.com.au/resources?q={search_term_string}");
      expect(JSON.stringify(siteGraph())).not.toContain("www.lifeinaustralia.com.au");
    } finally {
      if (previous === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
      else process.env.NEXT_PUBLIC_SITE_URL = previous;
    }
  });
  it("allows search and AI crawlers, and disallows only the private paths", () => {
    const body = robots();
    const rules = Array.isArray(body.rules) ? body.rules : [body.rules];
    const agents = rules.map((rule) => rule.userAgent);
    expect(agents).toContain("*");
    for (const bot of SEARCH_BOTS) expect(agents).toContain(bot);
    for (const rule of rules) {
      expect(rule.allow).toBe("/");
      expect(rule.disallow).toEqual([...ROBOTS_DISALLOW]);
    }
    expect(body.sitemap).toBe(`${getSiteUrl()}/sitemap.xml`);
    expect(JSON.stringify(body)).not.toContain("llms.txt");
    expect(JSON.stringify(body)).not.toContain("indexnow");
  });
});

describe("sitemap", () => {
  it("lists public pages with content dates and leaves drafts out", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    for (const path of STATIC_PATHS) expect(urls).toContain(absoluteUrl(path));
    for (const topic of topics) expect(urls).toContain(absoluteUrl(`/topics/${topic.slug}`));
    expect(urls).toContain(absoluteUrl("/articles/first-fortnight-brisbane"));
    expect(urls.some((url) => url.includes("draft-pipeline-fixture"))).toBe(false);
    expect(urls.some((url) => url.includes("your-first-week"))).toBe(false);
    expect(urls.some((url) => url.includes("llms.txt"))).toBe(false);

    const topic = entries.find((entry) => entry.url.endsWith("/topics/visas"));
    expect(topic?.lastModified).toBe(LAST_CHECKED);
    const article = publishedArticles(readArticlesSync()).find((item) => item.slug === "first-fortnight-brisbane");
    expect(article).toBeDefined();
    const listed = entries.find((entry) => entry.url.endsWith("/articles/first-fortnight-brisbane"));
    expect(listed?.lastModified).toBe(articleLastModified(article!));
    expect(articleLastModified({ date: "2026-10-01", updated: "2026-10-24" })).toBe("2026-10-24");
  });
});

describe("JSON-LD", () => {
  it("builds a site graph, breadcrumbs, a FAQ, and a blog post that match the visible copy", () => {
    const graph = siteGraph();
    expect(graph["@graph"].map((node) => node["@type"])).toEqual(["Organization", "WebSite"]);
    expect(graph["@graph"][0].name).toBe(SITE_NAME);
    expect(JSON.parse(JSON.stringify(graph))["@context"]).toBe("https://schema.org");

    const guide = getTopicGuide("banking");
    expect(guide).toBeDefined();
    const faq = faqJsonLd(guide!.questions);
    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.mainEntity[0].name).toBe(guide!.questions[0].question);
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe(guide!.questions[0].answer);

    const crumbs = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Banking", path: "/topics/banking" },
    ]);
    expect(crumbs["@type"]).toBe("BreadcrumbList");
    expect(crumbs.itemListElement[1].name).toBe("Banking");
    expect(crumbs.itemListElement[1].item).toBe(absoluteUrl("/topics/banking"));

    const article = publishedArticles(readArticlesSync())[0];
    const posting = articleJsonLd(article);
    expect(posting["@type"]).toBe("BlogPosting");
    expect(posting.headline).toBe(article.title);
    expect(posting.description).toBe(article.description);
    expect(posting.datePublished).toBe(article.date);
    expect(posting.dateModified).toBe(articleLastModified(article));
    expect(posting.author).toMatchObject({ name: "Yuvraj", url: absoluteUrl("/about") });
  });
});

describe("topic pages", () => {
  it("renders the answer, the questions, the sources, and matching FAQ JSON-LD", async () => {
    const page = await TopicPage({ params: Promise.resolve({ slug: "banking" }) });
    render(page);
    const guide = getTopicGuide("banking");
    expect(guide).toBeDefined();
    expect(screen.getByRole("heading", { level: 1, name: "Banking and money transfers" })).toBeInTheDocument();
    expect(screen.getByText(/Last reviewed/)).toBeInTheDocument();
    expect(screen.getByText(guide!.directAnswer)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: guide!.questions[0].question })).toBeInTheDocument();
    expect(screen.getByText(guide!.questions[0].answer)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Sources" })).toBeInTheDocument();
    const moneyLinks = screen.getAllByRole("link", { name: /Money and working in Australia/ });
    expect(moneyLinks.length).toBeGreaterThan(1);
    for (const link of moneyLinks) {
      expect(link).toHaveAttribute("href", expect.stringContaining("moneysmart.gov.au"));
      expect(link).toHaveAttribute("target", "_blank");
    }

    const blocks = [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) =>
      JSON.parse(node.textContent || "{}"),
    );
    const faq = blocks.find((block) => block["@type"] === "FAQPage");
    const crumbs = blocks.find((block) => block["@type"] === "BreadcrumbList");
    expect(faq.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => item.name)).toEqual(
      guide!.questions.map((question) => question.question),
    );
    expect(faq.mainEntity.map((item: { acceptedAnswer: { text: string } }) => item.acceptedAnswer.text)).toEqual(
      guide!.questions.map((question) => question.answer),
    );
    expect(crumbs.itemListElement.map((item: { name: string }) => item.name)).toEqual(["Home", "Banking"]);

    const links = screen.getAllByRole("link");
    const sponsored = links.filter((link) => (link.getAttribute("rel") || "").includes("sponsored"));
    expect(sponsored.length * 2).toBeLessThan(links.length);
  });
});

describe("article byline", () => {
  it("links the author and shows published and updated dates", () => {
    render(<ArticleByline article={{ date: "2026-10-24", updated: "2026-10-25" }} />);
    expect(screen.getByRole("link", { name: "Yuvraj" })).toHaveAttribute("href", "/about");
    expect(screen.getByText(/Published/)).toBeInTheDocument();
    expect(document.querySelector("time[datetime='2026-10-24']")).toBeTruthy();
    expect(document.querySelector("time[datetime='2026-10-25']")).toBeTruthy();
  });
});

describe("llms.txt and IndexNow", () => {
  it("serves a noindex llms.txt that names the topic pages", async () => {
    const response = await llmsTxt();
    expect(response.headers.get("x-robots-tag")).toBe("noindex");
    const body = await response.text();
    expect(body).toContain(SITE_NAME);
    expect(body).toContain(absoluteUrl("/topics/visas"));
    expect(body).toContain(absoluteUrl("/topics/transport"));
    expect(body).not.toContain("wise.com");
  });

  it("hides the IndexNow key until the env var is a valid key", async () => {
    const previous = process.env.INDEXNOW_KEY;
    delete process.env.INDEXNOW_KEY;
    expect((await indexNowKey()).status).toBe(404);
    process.env.INDEXNOW_KEY = "short";
    expect((await indexNowKey()).status).toBe(404);
    process.env.INDEXNOW_KEY = "indexnow1";
    const response = await indexNowKey();
    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toBe("noindex");
    expect(await response.text()).toBe("indexnow1");
    if (previous === undefined) delete process.env.INDEXNOW_KEY;
    else process.env.INDEXNOW_KEY = previous;
  });

  it("maps changed files to public URLs and skips drafts", () => {
    expect(isDraftMarkdown("---\ndraft: true\n---\n")).toBe(true);
    expect(isDraftMarkdown("---\ndraft: false\n---\n")).toBe(false);
    const paths = urlsForChangedPaths(
      ["content/articles/first-fortnight-brisbane.mdx", "content/articles/draft-pipeline-fixture.mdx", "app/about/page.tsx"],
      { topicSlugs: ["visas"], publishedSlugs: ["first-fortnight-brisbane"] },
    );
    expect(paths).toContain("/articles/first-fortnight-brisbane");
    expect(paths).toContain("/about");
    expect(paths).not.toContain("/articles/draft-pipeline-fixture");
    const beforePublishDay = new Date("2026-10-25T13:00:00.000Z");
    const onPublishDay = new Date("2026-10-25T14:00:00.000Z");
    expect(brisbaneDate(beforePublishDay)).toBe(indexNowBrisbaneDate(beforePublishDay));
    expect(isUnpublishedMarkdown('---\ndraft: false\npublishAt: "2026-10-26"\n---\n', beforePublishDay)).toBe(true);
    expect(isUnpublishedMarkdown("---\ndraft: false\npublishAt: 2026-10-26\n---\n", onPublishDay)).toBe(false);
    expect(isUnpublishedMarkdown("---\ndraft: true\npublishAt: \"2020-01-01\"\n---\n", onPublishDay)).toBe(true);
    expect(absoluteUrls("https://lifeinaustralia.com.au", ["/"])).toEqual(["https://lifeinaustralia.com.au/"]);
    expect(getSiteUrl() === CANONICAL_SITE_URL || getSiteUrl().startsWith("https://")).toBe(true);
  });
});

describe("referral share", () => {
  it("keeps referral links in the minority on every topic", () => {
    const visible = getVisibleLinks();
    for (const topic of topics) {
      const own = visible.filter((link) => link.topic === topic.slug);
      const referrals = own.filter((link) => link.referral);
      expect(referrals.length * 2).toBeLessThan(own.length);
    }
  });
});
