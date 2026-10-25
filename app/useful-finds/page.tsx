import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ExternalLink } from "@/components/external-link";
import { getVisibleLinks } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { AMAZON_ASSOCIATE_DISCLOSURE } from "@/lib/site";
import { PromotionCards } from "@/components/promotion-cards";
import "../community.css";

export const metadata = pageMetadata({title:"Useful finds",description:"Commercial resources for getting set up in Australia, with clear affiliate labels and a community-first approach.",path:"/useful-finds"});

export default function UsefulFindsPage() {
  const finds = getVisibleLinks().filter((link) => link.referral && link.category !== "financial");
  return (
    <div className="community-page">
      <Breadcrumbs items={[{name:"Home",path:"/"},{name:"Useful finds",path:"/useful-finds"}]} />
      <header className="community-heading"><p className="community-kicker">Useful, before anything else</p><h1>The useful finds.</h1><p>A small collection of commercial resources for getting set up here. Clear labels, a reason for each link, and room to make your own choice.</p></header>
      <div className="finds-disclosure"><strong>Looking for accommodation, work or travel offers?</strong><p>Explore the new <Link href="/offers">Offers section</Link> for unsponsored examples of free and future member placements.</p><p>Some household links below may earn a commission at no extra cost to you. <Link href="/disclosure">Read the full disclosure.</Link></p></div>
      <section className="mt-10" aria-labelledby="sample-promotions-title"><h2 id="sample-promotions-title" className="finds-section-title">Food & delivery work</h2><p className="mb-6 text-sm text-muted-foreground">Example promotional placements. These links go directly to the providers; no discount or commercial partnership is attached.</p><PromotionCards /></section>
      <section aria-labelledby="finds-title"><h2 id="finds-title" className="finds-section-title">Getting your household started</h2>
        {finds.length ? finds.map((find) => <article key={find.id} className="find-item"><div className="find-category">HOME<br />& STUDY</div><div><span className="referral-label">Referral link</span><h3>{find.title}</h3><p>{find.id === "amazon-au" ? "Browse household basics and textbooks. Compare the item, seller and delivery costs before you buy." : find.summary}</p><p className="find-note">{find.id === "amazon-au" ? "A general shopping resource, not a tested-product endorsement or a special discount." : "Check the provider’s current prices and terms."}</p><ExternalLink href={find.url} referral className="find-link">Visit {find.source} <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink></div></article>) : <p className="finds-disclosure">The shortlist is being prepared. Explore our <Link href="/resources">free official resources</Link> in the meantime.</p>}
      </section>
      <section className="finds-principles"><h2>Community first.<br />A sustainable business.</h2><div><p>Useful finds can help fund the time spent keeping this site. That is separate from the official information you come here to read.</p><ul><li>Commercial links are labelled before you click.</li><li>No invented savings or countdown offers.</li><li>Recommendations explain their purpose and limitations.</li></ul><p className="community-footnote">{AMAZON_ASSOCIATE_DISCLOSURE}</p></div></section>
    </div>
  );
}
