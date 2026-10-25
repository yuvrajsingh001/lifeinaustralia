import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AffiliateList } from "@/components/affiliate-list";
import { ArticleBody } from "@/components/article-body";
import { ArticleCover } from "@/components/article-cover";
import { FinanceWarning } from "@/components/finance-warning";
import { topics } from "@/content/topics";
import { publishedArticles, readArticles } from "@/lib/articles";
import { formatAuDate, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return publishedArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = publishedArticles(await readArticles()).find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/articles/${article.slug}` },
      openGraph: {
      title: `${article.title} · ${SITE_NAME}`,
      description: article.description,
      url: `/articles/${article.slug}`,
      type: "article",
      locale: "en_AU",
      images: article.coverImage ? [{ url: article.coverImage, alt: article.coverAlt }] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = publishedArticles(await readArticles()).find((item) => item.slug === slug);
  if (!article) notFound();
  const topic = topics.find((item) => item.slug === article.topic);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-muted-foreground">
        <Link href="/articles" className="hover:text-primary">
          Articles
        </Link>
        {topic ? (
          <>
            <span aria-hidden="true"> / </span>
            <Link href={`/topics/${topic.slug}`} className="hover:text-primary">
              {topic.navTitle}
            </Link>
          </>
        ) : null}
      </p>
      <p className="mt-4 text-xs font-semibold tracking-wide text-primary uppercase">
        {formatAuDate(article.date)}
        {article.tags.includes("sample") ? " · Sample" : ""}
      </p>
      <h1 className="mt-2 text-4xl leading-tight tracking-tight md:text-5xl">{article.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.description}</p>
      {article.coverImage && article.coverAlt ? (
        <ArticleCover
          image={article.coverImage}
          alt={article.coverAlt}
          credit={article.coverCredit}
          className="mt-6 overflow-hidden rounded-3xl border border-border bg-card"
        />
      ) : null}
      {article.tags.includes("sample") ? (
        <p className="mt-6 rounded-xl border border-primary/30 bg-accent px-4 py-3 text-sm leading-relaxed">
          Sample article. This post shows how a weekly piece is filed. It is not a news briefing. The official pages
          it links to are the source.
        </p>
      ) : null}
      {topic?.finance ? (
        <div className="mt-6">
          <FinanceWarning />
        </div>
      ) : null}
      <div className="mt-8">
        <ArticleBody source={article.body} affiliates={article.affiliateLinks} />
      </div>
      <AffiliateList links={article.affiliateLinks} />
    </article>
  );
}
