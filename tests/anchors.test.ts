import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const SCAN_DIRS = ["app", "components", "content", "lib"];
const ALLOWED = new Set([path.normalize("components/external-link.tsx")]);

function filesIn(dir: string): string[] {
  const absolute = path.join(ROOT, dir);
  if (!fs.existsSync(absolute)) return [];
  const found: string[] = [];
  for (const entry of fs.readdirSync(absolute, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...filesIn(rel));
    else if (/\.(tsx|ts|jsx|js|mdx|md)$/.test(entry.name)) found.push(rel);
  }
  return found;
}

describe("raw anchors", () => {
  it("fails if a raw <a> or target=_blank appears outside ExternalLink", () => {
    const offenders: string[] = [];
    for (const file of SCAN_DIRS.flatMap(filesIn)) {
      if (ALLOWED.has(path.normalize(file))) continue;
      const text = fs.readFileSync(path.join(ROOT, file), "utf8");
      if (/<a[\s>]/.test(text) || /target\s*=\s*["']_blank["']/.test(text)) {
        offenders.push(file);
      }
    }
    expect(offenders).toEqual([]);
  });
});
