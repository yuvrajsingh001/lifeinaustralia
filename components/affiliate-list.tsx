import { ExternalLink } from "@/components/external-link";
import { AMAZON_ASSOCIATE_DISCLOSURE } from "@/lib/site";
import type { AffiliateLink } from "@/lib/types";
import { isAffiliateVisible } from "@/lib/visibility";

export function AffiliateList({ links }: { links: readonly AffiliateLink[] }) {
  const visible = links.filter((link) => isAffiliateVisible(link));
  if (visible.length === 0) return null;
  const mentionsAmazon = visible.some((link) => {
    try {
      return new URL(link.url).hostname.endsWith("amazon.com.au");
    } catch {
      return false;
    }
  });

  return (
    <aside className="mt-10 rounded-2xl border border-border bg-card px-5 py-5">
      <h2 className="font-heading text-2xl tracking-tight">Commercial links</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        These are not official sources. A referral link may earn a commission, which does not change the price you pay.
      </p>
      <ul className="mt-4 space-y-3">
        {visible.map((link) => (
          <li key={link.url} className="flex flex-wrap items-center gap-2">
            <ExternalLink href={link.url} referral className="font-medium text-primary underline-offset-4 hover:underline">
              {link.label}
            </ExternalLink>
            <span className="rounded-full border border-referral/40 px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide text-referral uppercase">
              Referral link
            </span>
          </li>
        ))}
      </ul>
      {mentionsAmazon ? <p className="mt-4 text-sm leading-relaxed">{AMAZON_ASSOCIATE_DISCLOSURE}</p> : null}
    </aside>
  );
}
