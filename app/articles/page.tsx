import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { publishedArticles, readArticles } from "@/lib/articles";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description: `Notes from ${SITE_NAME} on settling in Australia. Drafts are not published.`,
  path: "/articles",
});

export default async function ArticlesPage() {
  const articles = publishedArticles(await readArticles());

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/articles" }]} />
      <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-primary uppercase">From the desk</p>
      <h1 className="mt-2 text-4xl tracking-tight md:text-5xl">Guides</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
        Short pieces that point back at the official pages. A file marked draft never appears here.
      </p>
      {articles.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
          No articles published yet.
        </p>
      ) : (
        <ul className="mt-8 space-y-5">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
