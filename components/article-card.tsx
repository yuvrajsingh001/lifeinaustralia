import Link from "next/link";
import { ArticleCover } from "@/components/article-cover";
import { topicTones } from "@/components/topic-tone";
import { topics } from "@/content/topics";
import { formatAuDate } from "@/lib/site";
import type { Article } from "@/lib/types";

export function ArticleCard({ article }: { article: Article }) {
  const topic = topics.find((item) => item.slug === article.topic);
  const tone = topic ? topicTones[topic.slug] : undefined;

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="guide-card group grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:grid-cols-5"
    >
      <div className="md:col-span-2">
        {article.coverImage && article.coverAlt ? (
          <ArticleCover image={article.coverImage} alt={article.coverAlt} credit={article.coverCredit} />
        ) : (
          <div className={`aspect-[16/9] md:h-full ${tone?.tile ?? "bg-accent"}`} aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-col justify-center p-5 md:col-span-3 md:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
          {article.tags.includes("sample") ? "Sample guide" : "Guide"}
          {topic ? ` · ${topic.navTitle}` : ""} ·{" "}
          {article.updated ? `Updated ${formatAuDate(article.updated)}` : formatAuDate(article.date)}
        </p>
        <p className="mt-2 font-heading text-3xl leading-tight tracking-tight group-hover:text-primary md:text-4xl">
          {article.title}
        </p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{article.description}</p>
      </div>
    </Link>
  );
}
