import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { cn } from "@/lib/utils";
import type { ResourceLink } from "@/lib/types";

export function LinkCard({ link, className }: { link: ResourceLink; className?: string }) {
  return (
    <ExternalLink
      href={link.url}
      referral={Boolean(link.referral)}
      className={cn(
        "group flex items-start justify-between gap-4 rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:border-primary/45 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-5",
        className,
      )}
    >
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {link.source}
          </span>
          {link.referral ? (
            <span className="rounded-full border border-referral/40 px-2 py-0.5 text-[0.68rem] font-semibold tracking-wide text-referral uppercase">
              Referral link
            </span>
          ) : null}
        </span>
        <span className="mt-1.5 block font-heading text-xl leading-snug tracking-tight text-foreground">
          {link.title}
        </span>
        <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{link.summary}</span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary motion-reduce:transition-none"
      />
    </ExternalLink>
  );
}
