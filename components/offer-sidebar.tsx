import Link from "next/link";
import type { ReadingSection } from "@/content/reading";
import { sampleOffers } from "@/content/offers";

export function OfferSidebar({ section }: { section: ReadingSection }) {
  const offer = sampleOffers.find(offer => offer.id === ({study:"scape",work:"uber",everyday:"klook"}[section]))!;
  return <aside className={`offer-sidebar offer-${offer.tone}`} aria-label="Sample commercial placement"><p className="placement-label">Unsponsored · Sample placement</p><span className="offer-brand">{offer.brand}</span><p className="offer-category">{offer.category}</p><h3>{offer.title}</h3><p>{offer.description}</p><Link href={`/offers#${offer.id}`}>Explore offers →</Link><small>No partnership or coupon is active.</small></aside>;
}
