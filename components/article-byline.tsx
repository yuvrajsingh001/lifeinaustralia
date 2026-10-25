import Link from "next/link";
import { formatAuDate, OWNER } from "@/lib/site";
import type { Article } from "@/lib/types";

export function ArticleByline({ article }: { article: Pick<Article, "date" | "updated"> }) {
  return (
    <div className="mt-4 space-y-1 text-sm leading-relaxed">
      <p>
        By{" "}
        <Link href="/about" className="font-medium text-primary underline-offset-4 hover:underline">
          {OWNER.name}
        </Link>
      </p>
      <p className="text-muted-foreground">
        Published <time dateTime={article.date}>{formatAuDate(article.date)}</time>
        {article.updated ? (
          <>
            {" "}
            · Updated <time dateTime={article.updated}>{formatAuDate(article.updated)}</time>
          </>
        ) : null}
      </p>
    </div>
  );
}
