import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { readingSections, sectionArticles, type ReadingSection as Section } from "@/content/reading";
import { OfferSidebar } from "@/components/offer-sidebar";

export async function ReadingSection({ section }: { section: Section }) {
  const data = readingSections[section];
  const articles = await sectionArticles(section);
  return <section className="reading-section" aria-labelledby="reading-title">
    <div className="reading-heading"><div><p className="section-label">The Life in Australia reading list</p><h2 id="reading-title">{data.title}</h2><p>{data.intro}</p></div><Link href="/articles">All guides <ArrowRight size={18} aria-hidden="true" /></Link></div>
    <div className="reading-layout"><div className="reading-grid">{articles.map((article, index) => <Link href={`/articles/${article.slug}`} className={`reading-card reading-${section}`} key={article.slug}>
      <div className="reading-card-top"><span>{article.tags.includes("sample") ? "Sample guide" : "Practical guide"}</span><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></div>
      <h3>{article.title}</h3><p>{article.description}</p><span className="reading-card-link">Read the guide <ArrowUpRight size={19} aria-hidden="true" /></span>
    </Link>)}</div><OfferSidebar section={section} /></div>
    <div className="reading-tools"><p>Need to check your pay or plan your hours?</p><Link href="/tools">Visit the tools page <ArrowRight size={18} aria-hidden="true" /></Link></div>
  </section>;
}
