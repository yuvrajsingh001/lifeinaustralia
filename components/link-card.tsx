import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { topicTones } from "@/components/topic-tone";
import { cn } from "@/lib/utils";
import { formatAuDateShort, LAST_CHECKED } from "@/lib/site";
import type { ResourceLink } from "@/lib/types";

export function LinkCard({ link, className }: { link: ResourceLink; className?: string }) {
  const tone = topicTones[link.topic];

  return (
    <ExternalLink
      href={link.url}
      referral={Boolean(link.referral)}
      className={cn(
        "resource-card group flex items-stretch overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span className={cn("w-2 shrink-0", tone.icon)} aria-hidden="true" />
      <span className="flex min-w-0 flex-1 items-start justify-between gap-4 px-4 py-4 sm:px-5">
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{link.source}</span>
            <span className="text-xs text-muted-foreground">Checked {formatAuDateShort(LAST_CHECKED)}</span>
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
        <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </span>
    </ExternalLink>
  );
}
