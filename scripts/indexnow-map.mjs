export const STATIC_PATHS = [
  "/",
  "/articles",
  "/resources",
  "/everyday",
  "/offers",
  "/tools",
  "/tools/work-hours",
  "/tools/pay-estimator",
  "/newsletter",
  "/useful-finds",
  "/about",
  "/editorial-policy",
  "/contact",
  "/disclaimer",
  "/disclosure",
  "/privacy",
];

export function isDraftMarkdown(raw) {
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontmatter) return true;
  return /^draft:\s*true\s*$/m.test(frontmatter[1]);
}

export function urlsForChangedPaths(files, { topicSlugs, publishedSlugs }) {
  const paths = new Set();
  const addAllTopics = () => {
    for (const slug of topicSlugs) paths.add(`/topics/${slug}`);
  };
  const addAllArticles = () => {
    for (const slug of publishedSlugs) paths.add(`/articles/${slug}`);
  };
  const addAll = () => {
    for (const path of STATIC_PATHS) paths.add(path);
    addAllTopics();
    addAllArticles();
  };

  for (const file of files) {
    const normalised = file.replaceAll("\\", "/");
    if (normalised === "app/layout.tsx") {
      addAll();
      continue;
    }
    if (normalised === "app/page.tsx" || normalised === "app/opengraph-image.tsx") {
      paths.add("/");
      continue;
    }
    if (
      normalised === "content/links.ts" ||
      normalised === "content/topics.ts" ||
      normalised === "content/topic-guides.ts" ||
      normalised === "app/topics/[slug]/page.tsx" ||
      normalised === "app/topics/[slug]/opengraph-image.tsx"
    ) {
      addAllTopics();
      paths.add("/");
      continue;
    }
    if (normalised === "app/articles/page.tsx" || normalised === "app/articles/opengraph-image.tsx") {
      paths.add("/articles");
      continue;
    }
    if (
      normalised === "app/articles/[slug]/page.tsx" ||
      normalised === "app/articles/[slug]/opengraph-image.tsx"
    ) {
      addAllArticles();
      continue;
    }
    if (normalised.startsWith("content/articles/") && normalised.endsWith(".mdx")) {
      const slug = normalised.slice("content/articles/".length, -".mdx".length);
      if (publishedSlugs.includes(slug)) paths.add(`/articles/${slug}`);
      continue;
    }
    if (normalised.startsWith("app/") && normalised.endsWith("/page.tsx") && !normalised.includes("[")) {
      const route = normalised.slice("app/".length, -"/page.tsx".length);
      paths.add(`/${route}`);
    }
  }

  return [...paths].sort();
}

export function absoluteUrls(origin, paths) {
  const base = origin.replace(/\/$/, "");
  return paths.map((path) => (path === "/" ? `${base}/` : `${base}${path}`));
}
