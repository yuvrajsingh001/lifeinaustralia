#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { STATIC_PATHS, absoluteUrls, isUnpublishedMarkdown, urlsForChangedPaths } from "./indexnow-map.mjs";

const KEY = /^[A-Za-z0-9-]{8,128}$/;

function loadDotEnv() {
  for (const name of [".env.local", ".env"]) {
    const file = path.join(process.cwd(), name);
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (process.env[key] === undefined) process.env[key] = value;
    }
  }
}

function topicSlugs() {
  const text = fs.readFileSync(path.join(process.cwd(), "content/topics.ts"), "utf8");
  return [...text.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]);
}

function publishedSlugs() {
  const dir = path.join(process.cwd(), "content/articles");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .filter((file) => !isUnpublishedMarkdown(fs.readFileSync(path.join(dir, file), "utf8")))
    .map((file) => file.slice(0, -".mdx".length));
}

function changedFiles() {
  return execSync("git diff --name-only HEAD~1", { encoding: "utf8" })
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

loadDotEnv();

const all = process.argv.includes("--all");
const configuredOrigin = (process.env.NEXT_PUBLIC_SITE_URL || "https://lifeinaustralia.com.au").trim().replace(/\/$/, "");
const origin = /^https?:\/\/(?:www\.)?lifeinaustralia\.com\.au$/i.test(configuredOrigin) ? "https://lifeinaustralia.com.au" : configuredOrigin;
const topics = topicSlugs();
const articles = publishedSlugs();

let paths = [];
if (all) {
  paths = [
    ...STATIC_PATHS,
    ...topics.map((slug) => `/topics/${slug}`),
    ...articles.map((slug) => `/articles/${slug}`),
  ];
} else {
  let files = [];
  try {
    files = changedFiles();
  } catch {
    console.error("IndexNow: could not read git diff against HEAD~1. Use npm run indexnow -- --all after the first deploy.");
    process.exit(1);
  }
  paths = urlsForChangedPaths(files, { topicSlugs: topics, publishedSlugs: articles });
}

if (paths.length === 0) {
  console.log("IndexNow: no changed URLs.");
  process.exit(0);
}

const key = process.env.INDEXNOW_KEY?.trim() ?? "";
if (!KEY.test(key)) {
  console.error("IndexNow: set INDEXNOW_KEY to 8-128 letters, numbers, or dashes. The site serves it at /indexnow.txt.");
  process.exit(1);
}

const urlList = absoluteUrls(origin, paths);
const host = new URL(origin).host;
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${origin}/indexnow.txt`,
    urlList,
  }),
});

if (response.status !== 200 && response.status !== 202) {
  console.error(`IndexNow: ${response.status} ${await response.text()}`);
  process.exit(1);
}

console.log(`IndexNow: submitted ${urlList.length} URL${urlList.length === 1 ? "" : "s"} (${response.status}).`);
