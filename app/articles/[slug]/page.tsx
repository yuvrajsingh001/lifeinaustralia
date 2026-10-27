import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AffiliateList } from "@/components/affiliate-list";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { ArticleBody } from "@/components/article-body";
import { ArticleByline } from "@/components/article-byline";
import { ArticleCover } from "@/components/article-cover";
import { OfferSidebar } from "@/components/offer-sidebar";
import type { ReadingSection } from "@/content/reading";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FinanceWarning } from "@/components/finance-warning";
import { JsonLd } from "@/components/json-ld";
import { topics } from "@/content/topics";
import { articleLastModified, publishedArticles, readArticles, readArticlesSync } from "@/lib/articles";
import { publishingInstant } from "@/lib/publishing-instant";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, OWNER } from "@/lib/site";
import { articleJsonLd } from "@/lib/structured-data";

export const instant = false;

export async function generateStaticParams() {
  const now = await publishingInstant();
  return publishedArticles(readArticlesSync(), now).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const now = await publishingInstant();
  const article = publishedArticles(await readArticles(), now).find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.date,
    modifiedTime: articleLastModified(article),
    authors: [{ name: OWNER.name, url: absoluteUrl("/about") }],
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const now = await publishingInstant();
  const article = publishedArticles(await readArticles(), now).find((item) => item.slug === slug);
  if (!article) notFound();
  const topic = topics.find((item) => item.slug === article.topic);
  const readingSection = (["study", "work", "everyday"] as ReadingSection[]).find(section => article.tags.includes(`section-${section}`));

  return (
    <article className={`article-page mx-auto ${readingSection ? "article-with-sidebar max-w-6xl" : "max-w-3xl"} px-4 py-10`}>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ]}
      />
      {article.tags.includes("sample") ? (
        <p className="mt-4 text-xs font-semibold tracking-wide text-primary uppercase">Sample</p>
      ) : null}
      <h1 className="mt-2 text-4xl leading-tight tracking-tight md:text-5xl">{article.title}</h1>
      <ArticleByline article={article} />
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.description}</p>
      {topic ? (
        <p className="mt-3 text-sm text-muted-foreground">
          Filed under{" "}
          <Link href={`/topics/${topic.slug}`} className="font-medium text-primary underline-offset-4 hover:underline">
            {topic.navTitle}
          </Link>
        </p>
      ) : null}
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
      <div className={readingSection ? "article-reading-layout mt-8" : "mt-8"}>
        <div><ArticleBody source={article.body} affiliates={article.affiliateLinks} bankingWarning={!topic?.finance} /></div>
        {readingSection ? <OfferSidebar section={readingSection} /> : null}
      </div>
      <AffiliateList links={article.affiliateLinks} />
      <NewsletterSignup source="article" />
      <JsonLd data={articleJsonLd(article)} />
    </article>
  );
}
