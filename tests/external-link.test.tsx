import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExternalLink, externalRel } from "@/components/external-link";

describe("externalRel", () => {
  it("keeps ordinary links free of sponsored", () => {
    expect(externalRel(false)).toBe("noopener noreferrer");
    expect(externalRel()).toBe("noopener noreferrer");
    expect(externalRel(false)).not.toContain("sponsored");
  });

  it("marks referral and affiliate links as sponsored", () => {
    expect(externalRel(true)).toBe("sponsored nofollow noopener noreferrer");
  });
});

describe("ExternalLink", () => {
  it("opens ordinary links in a new tab without sponsored", () => {
    render(<ExternalLink href="https://www.ato.gov.au/">Tax Office</ExternalLink>);
    const link = screen.getByRole("link", { name: /Tax Office/ });
    expect(link).toHaveAttribute("href", "https://www.ato.gov.au/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link.getAttribute("rel")).not.toContain("sponsored");
  });

  it("uses rel=sponsored on referral links, including Amazon", () => {
    render(
      <ExternalLink href="https://www.amazon.com.au/" referral>
        Amazon Australia
      </ExternalLink>,
    );
    const link = screen.getByRole("link", { name: /Amazon Australia/ });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "sponsored nofollow noopener noreferrer");
  });
});
