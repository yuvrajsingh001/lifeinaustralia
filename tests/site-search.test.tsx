import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteSearch } from "@/components/site-search";
import type { SearchEntry } from "@/lib/search";

const entries: SearchEntry[] = [{ id: "tfn", title: "Apply for a TFN", description: "Get a tax file number.", keywords: "ATO", kind: "Resource", href: "https://www.ato.gov.au/" }];
afterEach(cleanup);

describe("inline site search", () => {
  it("finds results without changing the current page and closes on selection", () => {
    const onSelect = vi.fn();
    const originalUrl = window.location.href;
    render(<SiteSearch entries={entries} onSelect={onSelect} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "TFN" } });
    expect(screen.getByRole("status")).toHaveTextContent("1 result");
    const result = screen.getByRole("link", { name: /Apply for a TFN/ });
    expect(result).toHaveAttribute("rel", "noopener noreferrer");
    expect(window.location.href).toBe(originalUrl);
    fireEvent.click(result);
    expect(onSelect).toHaveBeenCalledOnce();
  });
  it("shows empty results, clears the query and supports popular searches", () => {
    render(<SiteSearch entries={entries} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "no match" } });
    expect(screen.getByText("No matches yet")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "TFN" }));
    expect(screen.getByRole("status")).toHaveTextContent("1 result");
  });
});
