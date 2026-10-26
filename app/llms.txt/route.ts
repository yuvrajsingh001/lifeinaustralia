import { publishedArticles, readArticlesSync } from "@/lib/articles";
import { publishingInstant } from "@/lib/publishing-instant";
import { topics } from "@/content/topics";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export async function GET() {
  const now = await publishingInstant();
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Canonical: ${absoluteUrl("/")}`,
    "",
    "## Topics",
    "",
    ...topics.map((topic) => `- [${topic.title}](${absoluteUrl(`/topics/${topic.slug}`)}): ${topic.description}`),
    "",
    "## Guides",
    "",
    ...publishedArticles(readArticlesSync(), now).map(
      (article) => `- [${article.title}](${absoluteUrl(`/articles/${article.slug}`)}): ${article.description}`,
    ),
    "",
    "## About this site",
    "",
    `- [Resources](${absoluteUrl("/resources")})`,
    `- [Tools](${absoluteUrl("/tools")})`,
    `- [Everyday life](${absoluteUrl("/everyday")})`,
    `- [Offers — unsponsored previews](${absoluteUrl("/offers")})`,
    `- [Useful finds](${absoluteUrl("/useful-finds")})`,
    `- [The Life Letter](${absoluteUrl("/newsletter")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [Editorial policy](${absoluteUrl("/editorial-policy")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Disclaimer](${absoluteUrl("/disclaimer")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
