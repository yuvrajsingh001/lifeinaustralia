import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AffiliateList } from "@/components/affiliate-list";
import { DisclosureBody } from "@/components/legal-copy";
import { FinanceWarning } from "@/components/finance-warning";
import { SiteFooter } from "@/components/site-footer";
import { AMAZON_ASSOCIATE_DISCLOSURE, FINANCE_WARNING_TITLE } from "@/lib/site";

vi.mock("next/link", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ href, children, ...props }: { href: string; children: ReactNode }) =>
      createElement("a", { href, ...props }, children),
  };
});

describe("disclosure surfaces", () => {
  it("prints the exact Amazon sentence in the footer and on the disclosure page", () => {
    const { unmount } = render(<SiteFooter />);
    expect(screen.getByText(AMAZON_ASSOCIATE_DISCLOSURE)).toBeInTheDocument();
    unmount();
    render(<DisclosureBody />);
    expect(screen.getByText(AMAZON_ASSOCIATE_DISCLOSURE)).toBeInTheDocument();
  });

  it("shows a general advice warning", () => {
    render(<FinanceWarning />);
    expect(screen.getByRole("note", { name: FINANCE_WARNING_TITLE })).toBeInTheDocument();
    expect(screen.getByText(/does not take into account your objectives, financial situation, or needs/i)).toBeInTheDocument();
  });

  it("hides a financial affiliate and sponsors a product affiliate", () => {
    render(
      <AffiliateList
        links={[
          { label: "Amazon Australia", url: "https://www.amazon.com.au/", category: "product" },
          { label: "Wise", url: "https://wise.com/au/", category: "financial" },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: /Amazon Australia/ })).toHaveAttribute(
      "rel",
      "sponsored nofollow noopener noreferrer",
    );
    expect(screen.queryByRole("link", { name: /Wise/ })).not.toBeInTheDocument();
    expect(screen.getByText(AMAZON_ASSOCIATE_DISCLOSURE)).toBeInTheDocument();
  });
});
