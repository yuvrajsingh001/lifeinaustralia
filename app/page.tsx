import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { HomeExplorer } from "@/components/home-explorer";
import { TopicGrid } from "@/components/topic-grid";
import { topics } from "@/content/topics";
import { publishedArticles, readArticles } from "@/lib/articles";
import { getChecklist, getVisibleLinks } from "@/lib/links";
import { formatAuDate, OWNER, SITE_NAME } from "@/lib/site";

export default async function HomePage() {
  const links = getVisibleLinks();
  const starting = getChecklist().slice(0, 4);
  const latest = publishedArticles(await readArticles())[0];

  return (
    <div className="hero-wash">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:pt-14">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              For international students and new migrants
            </p>
            <h1 className="mt-3 max-w-xl text-[2.6rem] leading-[1.05] font-medium tracking-tight md:text-6xl">
              The official page, without the scavenger hunt.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {SITE_NAME} files the government sites you need after you arrive in Australia — visas, tax, rent, health,
              and work. It does not calculate points, and it does not give advice.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Kept by {OWNER.name} in {OWNER.location}.
            </p>
          </div>
          <div className="lg:col-span-12 lg:row-start-2">
            <HomeExplorer topics={topics} links={links} />
          </div>
          <aside className="rounded-2xl border border-border bg-card/80 p-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-8">
            <h2 className="font-heading text-2xl tracking-tight">Open these first</h2>
            <ol className="mt-3 divide-y divide-border">
              {starting.map((link, index) => (
                <li key={link.id} className="py-3 first:pt-1">
                  <ExternalLink href={link.url} referral={Boolean(link.referral)} className="group block">
                    <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {String(index + 1).padStart(2, "0")} · {link.source}
                    </span>
                    <span className="mt-0.5 block font-medium text-foreground group-hover:text-primary">
                      {link.title}
                    </span>
                  </ExternalLink>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="mt-12">
          <TopicGrid topics={topics} links={links} />
        </div>

        {latest ? (
          <section className="mt-14 border-t border-border pt-10">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-3xl tracking-tight">From the desk</h2>
              <Link href="/articles" className="text-sm font-medium text-primary">
                All articles
              </Link>
            </div>
            <Link
              href={`/articles/${latest.slug}`}
              className="mt-4 block max-w-2xl rounded-2xl border border-border bg-card p-5 hover:border-primary/45"
            >
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                {latest.tags.includes("sample") ? "Sample article" : "Article"} · {formatAuDate(latest.date)}
              </p>
              <p className="mt-2 font-heading text-3xl leading-tight tracking-tight">{latest.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{latest.description}</p>
            </Link>
          </section>
        ) : null}
      </div>
    </div>
  );
}
