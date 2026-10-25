import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function externalRel(referral = false): string {
  return referral ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer";
}

type ExternalLinkProps = {
  href: string;
  referral?: boolean;
  className?: string;
  children: ReactNode;
};

export function ExternalLink({ href, referral = false, className, children }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel={externalRel(referral)} className={cn(className)}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
