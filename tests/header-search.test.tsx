import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/site-header";

afterEach(cleanup);

describe("non-modal header search", () => {
  it("opens inside the header without hiding the brand or adding a modal backdrop", () => {
    render(<SiteHeader searchEntries={[]} />);
    const trigger = screen.getByRole("button", { name: "Search the site" });
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Site search" }).closest("header")).toBe(screen.getByRole("banner"));
    expect(screen.getByRole("searchbox")).toHaveFocus();
    expect(screen.getByRole("link", { name: "Life in Australia" })).toBeVisible();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.querySelector('[data-slot="sheet-overlay"]')).toBeNull();
    expect(document.querySelector("[inert]")).toBeNull();
  });

  it("closes on Escape and restores focus to the trigger", () => {
    render(<SiteHeader searchEntries={[]} />);
    const trigger = screen.getByRole("button", { name: "Search the site" });
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("searchbox"), { key: "Escape" });
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("closes with the close button or a click outside the header", () => {
    render(<><SiteHeader searchEntries={[]} /><main><button>Page content</button></main></>);
    const trigger = screen.getByRole("button", { name: "Search the site" });
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: "Close search" }));
    expect(trigger).toHaveFocus();
    fireEvent.click(trigger);
    fireEvent.pointerDown(screen.getByRole("button", { name: "Page content" }));
    expect(screen.queryByRole("searchbox")).not.toBeInTheDocument();
  });
});
