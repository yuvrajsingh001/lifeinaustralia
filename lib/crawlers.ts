/** Crawlers that may use pages for search or for AI answers. All are allowed. */
export const SEARCH_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Bingbot",
] as const;

/** Paths that are not public content. Everything else, including /llms.txt, is allowed. */
export const ROBOTS_DISALLOW = ["/api", "/previews"] as const;
