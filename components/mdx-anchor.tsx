import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { isHiddenFinancialHref, isReferralHref } from "@/lib/links";
import type { AffiliateLink } from "@/lib/types";

export function MdxAnchor({
  href,
  children,
  affiliates = [],
}: {
  href?: string;
  children?: ReactNode;
  affiliates?: readonly AffiliateLink[];
}) {
  if (!href) return <>{children}</>;
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
        {children}
      </Link>
    );
  }
  if (isHiddenFinancialHref(href, affiliates)) {
    return <span>{children}</span>;
  }
  return (
    <ExternalLink
      href={href}
      referral={isReferralHref(href, affiliates)}
      className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
    >
      {children}
    </ExternalLink>
  );
}
