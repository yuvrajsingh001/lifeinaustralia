import type { Metadata } from "next";
import Link from "next/link";
import { publishedArticles, readArticles } from "@/lib/articles";
import { formatAuDate, SITE_NAME } from "@/lib/site";
import { topics } from "@/content/topics";

export const metadata: Metadata = {
  title: "Articles",
  description: `Notes from ${SITE_NAME} on settling in Australia. Drafts are not published.`,
  alternates: { canonical: "/articles" },
  openGraph: {
    title: `Articles · ${SITE_NAME}`,
    description: `Notes from ${SITE_NAME} on settling in Australia.`,
    url: "/articles",
    locale: "en_AU",
    type: "website",
  },
};

export default async function ArticlesPage() {
  const articles = publishedArticles(await readArticles());

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl tracking-tight md:text-5xl">Articles</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
        Short pieces that point back at the official pages. A file marked draft never appears here.
      </p>
      {articles.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
          No articles published yet.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {articles.map((article) => {
            const topic = topics.find((item) => item.slug === article.topic);
            return (
              <li key={article.slug}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="block rounded-2xl border border-border bg-card p-5 hover:border-primary/45"
                >
                  <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                    {article.tags.includes("sample") ? "Sample · " : ""}
                    {formatAuDate(article.date)}
                    {topic ? ` · ${topic.navTitle}` : ""}
                  </p>
                  <p className="mt-2 font-heading text-3xl leading-tight tracking-tight">{article.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{article.description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
