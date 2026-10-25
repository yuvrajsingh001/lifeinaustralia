import { ArrowUpRight, Bike, UtensilsCrossed } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { samplePromotions } from "@/content/promotions";
import "./promotion-cards.css";

export function PromotionCards() {
  return (
    <div className="promotion-grid">
      {samplePromotions.map((promotion) => (
        <article key={promotion.id} className={`promotion-card promotion-${promotion.theme}`}>
          <div className="promotion-top"><strong>{promotion.brand}</strong><span>Sample promotion</span></div>
          <div className="promotion-body"><div><p className="promotion-eyebrow">{promotion.eyebrow}</p><h3>{promotion.title}</h3><p>{promotion.description}</p></div><span className="promotion-icon" aria-hidden="true">{promotion.theme === "uber" ? <UtensilsCrossed /> : <Bike />}</span></div>
          <ExternalLink href={promotion.url} className="promotion-button">{promotion.action} <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
          <p className="promotion-note">Example placement. No special offer, paid partnership or referral code.</p>
        </article>
      ))}
    </div>
  );
}
