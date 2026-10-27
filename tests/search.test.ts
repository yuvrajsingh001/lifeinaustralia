import { describe, expect, it } from "vitest";
import { searchEntries, type SearchEntry } from "@/lib/search";

const entries: SearchEntry[] = [
  { id: "topic", title: "Tax and super", description: "Apply for a tax file number.", keywords: "TFN ATO", href: "/topics/tax-super", kind: "Topic" },
  { id: "guide", title: "Your first TFN", description: "A guide to starting work.", keywords: "tax", href: "/articles/first-tfn", kind: "Guide" },
  { id: "tool", title: "Work hours", description: "Plan a fortnight of shifts.", keywords: "visa study", href: "/tools/work-hours", kind: "Tool" },
];

describe("site search", () => {
  it("matches case-insensitively across keywords and prioritizes titles", () => {
    expect(searchEntries(entries, "  tFn  ").map((entry) => entry.id)).toEqual(["guide", "topic"]);
  });
  it("requires every search word while allowing them in different fields", () => {
    expect(searchEntries(entries, "study shifts").map((entry) => entry.id)).toEqual(["tool"]);
    expect(searchEntries(entries, "TFN shifts")).toEqual([]);
  });
  it("handles empty queries and no matches", () => {
    expect(searchEntries(entries, " \t ")).toEqual([]);
    expect(searchEntries(entries, "zzzzzz")).toEqual([]);
  });
  it("matches unfinished words as the reader types", () => {
    const rights: SearchEntry = { id: "rights", title: "Work rights", description: "Check your visa conditions.", keywords: "employment", kind: "Topic", href: "/topics/visas" };
    for (const query of ["r", "rig", "right", "rights", "work rig", "condit", "emplo"]) {
      expect(searchEntries([rights], query)).toEqual([rights]);
    }
    expect(searchEntries([rights], "ight")).toEqual([]);
    expect(searchEntries([rights], "work banana")).toEqual([]);
  });
  it("ranks a complete word above a prefix match", () => {
    const makeEntry = (id: string, title: string): SearchEntry => ({ id, title, description: "", keywords: "", kind: "Guide", href: `/articles/${id}` });
    expect(searchEntries([makeEntry("prefix", "Rightful pay"), makeEntry("exact", "Your right to pay")], "right").map((entry) => entry.id)).toEqual(["exact", "prefix"]);
  });
  it("understands natural-language requests and alternate names", () => {
    expect(searchEntries(entries, "How do I get my tax number?").map((entry) => entry.id)).toContain("guide");
    expect(searchEntries(entries, "I need a tax number").map((entry) => entry.id)).toContain("guide");
    expect(searchEntries(entries, "how many hours can I work?").map((entry) => entry.id)).toEqual(["tool"]);
  });
  it("matches a housing intent without exact wording and preserves extra constraints", () => {
    const housing: SearchEntry = { id: "housing", title: "Renting in Brisbane", description: "Housing and rental information.", keywords: "bond", kind: "Topic", href: "/topics/housing" };
    expect(searchEntries([housing], "I need somewhere to live")).toEqual([housing]);
    expect(searchEntries([housing], "somewhere to live in Brisbane")).toEqual([housing]);
    expect(searchEntries([housing], "somewhere to live in Sydney")).toEqual([]);
    expect(searchEntries([housing], "bonds")).toEqual([]);
  });
});

