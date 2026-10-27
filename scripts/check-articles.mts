import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  affiliateUrls,
  classifyLinkResult,
  externalUrls,
  linkFailureReason,
  linkWarningReason,
  reviewCommercialLinks,
  type LinkVerdict,
} from "@/lib/article-check";
import { isArticlePublic, parseArticleSource } from "@/lib/articles";
import type { Article } from "@/lib/types";

const RETRIES = 3;
const CONCURRENCY = 4;
const REQUEST_TIMEOUT_MS = 20_000;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

type Probe = { status?: number; errorCode?: string };

type LinkReport = {
  url: string;
  verdict: LinkVerdict;
  detail: string;
};

function git(command: string): string {
  return execSync(command, { encoding: "utf8" }).trim();
}

function changedEntries(): { status: string; file: string }[] {
  const base = process.env.GITHUB_BASE_REF ?? "main";
  const ref = `origin/${base}`;
  try {
    git(`git rev-parse --verify ${ref}`);
  } catch {
    git(`git fetch origin ${base}`);
  }
  const output = git(`git diff --name-status ${ref}...HEAD`);
  if (!output) return [];
  return output.split("\n").flatMap((line) => {
    const parts = line.split("\t");
    if (parts.length < 2) return [];
    const status = parts[0];
    if (status.startsWith("R") || status.startsWith("C")) {
      return [{ status: "M", file: parts[parts.length - 1] }];
    }
    if (status === "A" || status === "M" || status === "D") return [{ status, file: parts[1] }];
    return [];
  });
}

function articleFiles(root: string): string[] {
  const dir = path.join(root, "content/articles");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.join("content/articles", file))
    .sort();
}

async function request(url: string, method: "GET" | "HEAD"): Promise<Probe> {
  try {
    const response = await fetch(url, {
      method,
      redirect: "follow",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: {
        accept: "text/html,application/xhtml+xml",
        "user-agent": USER_AGENT,
      },
    });
    await response.body?.cancel();
    return { status: response.status };
  } catch (error) {
    return { errorCode: errorCode(error) };
  }
}

function errorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  if ("code" in error && typeof error.code === "string") return error.code;
  if ("cause" in error && error.cause && typeof error.cause === "object") {
    if ("code" in error.cause && typeof error.cause.code === "string") return error.cause.code;
    if ("name" in error.cause && error.cause.name === "ConnectTimeoutError") return "TIMEOUT";
  }
  if ("name" in error && (error.name === "TimeoutError" || error.name === "AbortError")) return "TIMEOUT";
  return undefined;
}

async function probe(url: string): Promise<Probe> {
  const head = await request(url, "HEAD");
  if (head.status && head.status < 400) return head;
  if (head.errorCode === "ENOTFOUND" || head.errorCode === "ENODATA") return head;
  const get = await request(url, "GET");
  if (get.status) return get;
  if (head.status) return head;
  return get.errorCode ? get : head;
}

async function checkLink(url: string): Promise<LinkReport> {
  let last: Probe = {};
  for (let attempt = 1; attempt <= RETRIES; attempt += 1) {
    last = await probe(url);
    const verdict = classifyLinkResult(last);
    const definitive = last.status === 404 || last.status === 410;
    if (verdict === "ok" || definitive || attempt === RETRIES) {
      const detail =
        verdict === "fail" ? linkFailureReason(last) : verdict === "warn" ? linkWarningReason(last) : `HTTP ${last.status}`;
      return { url, verdict, detail };
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 700));
  }
  return { url, verdict: "warn", detail: linkWarningReason(last) };
}

async function checkLinks(urls: readonly string[]): Promise<LinkReport[]> {
  const reports: LinkReport[] = new Array(urls.length);
  let next = 0;
  async function worker() {
    for (;;) {
      const index = next;
      next += 1;
      if (index >= urls.length) return;
      reports[index] = await checkLink(urls[index]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, () => worker()));
  return reports;
}

function loadArticle(root: string, file: string): Article {
  const slug = path.basename(file, ".mdx");
  return parseArticleSource(slug, fs.readFileSync(path.join(root, file), "utf8"));
}

function publishLine(article: Article): string {
  if (article.draft) return "`draft: true`, so merging does not publish this article.";
  if (!article.publishAt) return "`draft: false` and no `publishAt`, so merging publishes it.";
  if (isArticlePublic(article, new Date())) {
    return `\`draft: false\` and \`publishAt: ${article.publishAt}\`, which is already due in Australia/Brisbane, so merging publishes it.`;
  }
  return `\`draft: false\` and \`publishAt: ${article.publishAt}\`. It stays a 404 until that date in Australia/Brisbane, including on this preview.`;
}

function markdownTable(reports: readonly LinkReport[]): string {
  if (reports.length === 0) return "No external links.";
  const lines = ["| Result | Detail | URL |", "| --- | --- | --- |"];
  for (const report of reports) {
    lines.push(`| ${report.verdict} | ${report.detail.replaceAll("|", "\\|")} | ${report.url.replaceAll("|", "\\|")} |`);
  }
  return lines.join("\n");
}

async function main(): Promise<void> {
  const root = process.env.ARTICLE_CHECK_ROOT
    ? path.resolve(process.env.ARTICLE_CHECK_ROOT)
    : git("git rev-parse --show-toplevel");
  process.chdir(root);

  const entries = changedEntries();
  const articleChanges = entries.filter((entry) => entry.file.startsWith("content/articles/") && entry.file.endsWith(".mdx"));
  const imagesChanged = entries.some((entry) => entry.file.startsWith("public/images/articles/"));
  const removed = articleChanges.filter((entry) => entry.status === "D").map((entry) => entry.file);
  const present = articleChanges.filter((entry) => entry.status !== "D").map((entry) => entry.file);
  const toParse = imagesChanged ? articleFiles(root) : present;
  const toLink = new Set(present);

  const sections: string[] = ["## Article check", ""];
  let failed = false;

  if (toParse.length === 0 && removed.length === 0) {
    sections.push("No article files changed. Frontmatter and link checks were not required.");
  }

  for (const file of removed) {
    sections.push(`### ${file}`, "", "Removed. Nothing to validate.", "");
  }

  const parsed: { file: string; article: Article }[] = [];
  for (const file of toParse) {
    try {
      parsed.push({ file, article: loadArticle(root, file) });
    } catch (error) {
      failed = true;
      const message = error instanceof Error ? error.message : String(error);
      sections.push(`### ${file}`, "", `Frontmatter failed: ${message}`, "");
    }
  }

  const linkTargets = new Map<string, string[]>();
  for (const item of parsed) {
    if (!toLink.has(item.file) && !imagesChanged) continue;
    if (!present.includes(item.file)) continue;
    const urls = [...new Set([...externalUrls(item.article.body), ...affiliateUrls(item.article.affiliateLinks)])];
    linkTargets.set(item.file, urls);
  }

  const uniqueUrls = [...new Set([...linkTargets.values()].flat())];
  const reports = uniqueUrls.length > 0 ? await checkLinks(uniqueUrls) : [];
  const byUrl = new Map(reports.map((report) => [report.url, report]));

  for (const item of parsed) {
    const commercial = reviewCommercialLinks(item.article);
    if (commercial.failures.length > 0) failed = true;
    sections.push(`### ${item.article.slug}`, "", `File: \`${item.file}\``, "", publishLine(item.article), "");
    if (item.article.coverImage) {
      sections.push(`Cover: \`${item.article.coverImage}\``, "");
    } else {
      sections.push("Cover: none.", "");
    }
    sections.push("Commercial links:", "");
    for (const note of commercial.notes) sections.push(`- ${note}`);
    for (const failure of commercial.failures) sections.push(`- Failed: ${failure}`);
    sections.push("");
    if (present.includes(item.file)) {
      const urls = linkTargets.get(item.file) ?? [];
      const articleReports = urls.map((url) => byUrl.get(url)).filter((report): report is LinkReport => Boolean(report));
      if (articleReports.some((report) => report.verdict === "fail")) failed = true;
      sections.push(markdownTable(articleReports), "");
    } else {
      sections.push("Links were not requested again. This file was re-parsed because a cover image changed.", "");
    }
  }

  const warningCount = reports.filter((report) => report.verdict === "warn").length;
  const failureCount = reports.filter((report) => report.verdict === "fail").length;
  sections.push(
    failed ? "### Result" : "### Result",
    "",
    failed
      ? `Failed. ${failureCount} dead link${failureCount === 1 ? "" : "s"}. ${warningCount} warning${warningCount === 1 ? "" : "s"} did not fail the check.`
      : `Passed. ${warningCount} warning${warningCount === 1 ? "" : "s"}. 403, 429, and other bot blocks stay warnings. Only HTTP 404, HTTP 410, and DNS failures fail the check.`,
  );

  const summary = `${sections.join("\n")}\n`;
  process.stdout.write(summary);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
  }
  if (failed) process.exitCode = 1;
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.stack ?? error.message : String(error);
  console.error(message);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n## Article check\n\nThe checker crashed.\n\n\`\`\`\n${message}\n\`\`\`\n`);
  }
  process.exitCode = 1;
});
