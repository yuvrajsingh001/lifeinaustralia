import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { OffersBrowser } from "@/components/offers-browser";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title:"Offers", description:"Explore sample accommodation, gig work, travel and money transfer placements. Unsponsored previews of free and future member offers.", path:"/offers" });
export default function OffersPage() {
  return <div className="content-page offers-page"><Breadcrumbs items={[{name:"Home",path:"/"},{name:"Offers",path:"/offers"}]} /><header className="page-banner"><p className="section-label">A little extra for life here</p><h1>Good finds.<br />More possibilities.</h1><p>Accommodation, work and weekends away. A preview of the kinds of offers we’re building for the community.</p></header><div className="offers-disclosure"><strong>Unsponsored examples</strong><p>These brands illustrate future placements. We have no partnership with them, receive no commission from these sample links and offer no coupons. “Members” shows a planned format, not an available membership.</p></div><OffersBrowser /><section className="offers-partner"><div><p className="section-label">For future partners</p><h2>Useful to our readers?<br />There’s a place for it.</h2></div><div><p>We plan to offer clearly labelled sidebar placements, public offers and member benefits from relevant businesses. Every live offer will include eligibility, expiry and its commercial relationship.</p><Link href="/contact">Discuss a future placement →</Link><p><Link href="/disclosure">How commercial links will be labelled</Link></p></div></section></div>;
}
