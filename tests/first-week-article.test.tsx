import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArticleHeading } from "@/components/article-body";
import { isOpenBankAccountHeading } from "@/lib/bank-account-heading";
import { readArticlesSync } from "@/lib/articles";
import { FINANCE_WARNING_TITLE } from "@/lib/site";

const ARTICLE_PATH = path.join(process.cwd(), "content/articles/your-first-week-in-australia-7-things-to-sort-out.mdx");

const YUVRAJ_QUOTES = [
  "I arrived from India in 2022 to study at UQ. Getting used to the uni style, where you come in for your classes and then go, took me a while.",
  "I first opened an account with CommBank, then later moved to Westpac for a better savings interest rate. All they asked for was my passport and visa, and my card arrived in about 10 days.",
  "My tip is to get these seven sorted early. Once classes and shifts start, life gets busy. For me, managing jobs alongside a proper nutrition routine was the hardest part.",
];

describe("first-week article", () => {
  const source = fs.readFileSync(ARTICLE_PATH, "utf8");

  it("keeps Yuvraj's three notes and does not link or affiliate a bank", () => {
    for (const quote of YUVRAJ_QUOTES) expect(source).toContain(`> **From Yuvraj:** ${quote}`);
    expect(source).not.toContain("{/* YUVRAJ");
    const article = readArticlesSync().find((item) => item.slug === "your-first-week-in-australia-7-things-to-sort-out");
    if (!article) throw new Error("missing first-week article");
    expect(article.draft).toBe(true);
    expect(article.topic).toBe("arriving");
    expect(article.affiliateLinks).toEqual([]);
    expect(article.body).not.toMatch(/\[[^\]]*\]\(https?:\/\/[^)]*(commbank|westpac|anz\.com|nab\.com|suncorp|boq)/i);
    expect(source).toContain("We're not recommending any of them.");
  });

  it("recognises only the bank-account heading", () => {
    expect(isOpenBankAccountHeading("2. Open a bank account")).toBe(true);
    expect(isOpenBankAccountHeading("  2. Open a bank account  ")).toBe(true);
    expect(isOpenBankAccountHeading("1. Get a local SIM or phone plan")).toBe(false);
  });
});

describe("banking section warning", () => {
  it("renders the existing general advice warning under the bank heading", () => {
    render(<ArticleHeading bankingWarning>2. Open a bank account</ArticleHeading>);
    const heading = screen.getByRole("heading", { name: "2. Open a bank account" });
    const warning = screen.getByRole("note", { name: FINANCE_WARNING_TITLE });
    expect(heading.compareDocumentPosition(warning) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(/Bank accounts, money transfers, and super funds are commercial products/)).toBeInTheDocument();
  });

  it("leaves the warning off for other headings and when the topic already shows it", () => {
    const { unmount } = render(<ArticleHeading bankingWarning>1. Get a local SIM or phone plan</ArticleHeading>);
    expect(screen.queryByRole("note", { name: FINANCE_WARNING_TITLE })).not.toBeInTheDocument();
    unmount();
    render(<ArticleHeading>2. Open a bank account</ArticleHeading>);
    expect(screen.queryByRole("note", { name: FINANCE_WARNING_TITLE })).not.toBeInTheDocument();
  });
});
