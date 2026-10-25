"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { offerCategories, sampleOffers } from "@/content/offers";

export function OffersBrowser() {
  const [category, setCategory] = useState<string>("All");
  const [access, setAccess] = useState("all");
  const offers = sampleOffers.filter(offer => (category === "All" || offer.category === category) && (access === "all" || offer.access === access));
  return <>
    <div className="offers-filters"><div role="group" aria-label="Offer category">{offerCategories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><label>Show <select value={access} onChange={event => setAccess(event.target.value)}><option value="all">All access types</option><option value="free">Free to browse</option><option value="members">Members preview</option></select></label></div>
    <p className="offers-count" role="status">{offers.length} sample {offers.length === 1 ? "placement" : "placements"}</p>
    <div className="offers-grid">{offers.map(offer => <article id={offer.id} key={offer.id} className={`offer-card offer-${offer.tone}`}><div className="offer-card-brand"><span className="offer-brand">{offer.brand}</span><span className="access-label">{offer.access === "free" ? "Free to browse" : "Members · Preview"}</span></div><div className="offer-card-body"><p className="placement-label">Unsponsored · {offer.category}</p><h2>{offer.title}</h2><p>{offer.description}</p><p className="offer-note">{offer.note}</p>{offer.access === "free" ? <ExternalLink href={offer.href} className="offer-action">Visit provider ↗</ExternalLink> : <details className="member-preview"><summary>View member placement preview</summary><p>Member benefits are planned. Membership, sign-in and coupon redemption are not available yet. This example shows where an agreed benefit, eligibility, expiry and partner link would appear.</p>{offer.id === "wise" ? <Link href="/topics/banking">Read our money transfer guide →</Link> : <ExternalLink href={offer.href}>Browse the provider’s public site ↗</ExternalLink>}</details>}</div></article>)}</div>
    {offers.length === 0 && <p className="source-callout">No sample placements match these filters. Try another category or access type.</p>}
  </>;
}
