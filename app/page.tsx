import { ArticleCard } from "@/components/article-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FirstWeek } from "@/components/first-week";
import { HeroArt } from "@/components/hero-art";
import { HomeExplorer } from "@/components/home-explorer";
import { TopicGrid } from "@/components/topic-grid";
import { TrustStrip } from "@/components/trust-strip";
import { topics } from "@/content/topics";
import { publishedArticles, readArticles } from "@/lib/articles";
import { getChecklist, getVisibleLinks } from "@/lib/links";
import { OWNER, SITE_NAME } from "@/lib/site";

export default async function HomePage() {
  const links = getVisibleLinks();
  const steps = getChecklist();
  const latest = publishedArticles(await readArticles())[0];

  return (
    <div className="hero-wash">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 md:pt-12">
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ name: "Home", path: "/" }]} />
            <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              For international students and new migrants
            </p>
            <h1 className="mt-3 max-w-xl text-[2.7rem] leading-[1.02] font-medium tracking-tight md:text-6xl">
              The official page, without the scavenger hunt.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {SITE_NAME} files the government sites you need after you arrive in Australia — visas, tax, rent, health,
              and work. It does not calculate points, and it does not give advice.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Kept by {OWNER.name} in {OWNER.location}.
            </p>
            <TrustStrip />
            <div className="mt-6">
              <HomeExplorer topics={topics} links={links} />
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroArt />
          </div>
        </section>

        <FirstWeek steps={steps} />

        <section className="mt-14" aria-labelledby="topics-title">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Browse by what you need</p>
          <h2 id="topics-title" className="mt-1 text-3xl tracking-tight md:text-4xl">
            Nine starting points
          </h2>
          <div className="mt-5">
            <TopicGrid topics={topics} links={links} />
          </div>
        </section>

        {latest ? (
          <section className="mt-14" aria-labelledby="guides-title">
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">From the desk</p>
            <h2 id="guides-title" className="mt-1 text-3xl tracking-tight md:text-4xl">
              A guide you can read this week
            </h2>
            <div className="mt-5">
              <ArticleCard article={latest} />
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
