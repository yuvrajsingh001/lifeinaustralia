import { ExternalLink } from "@/components/external-link";
import { formatAuDateShort, LAST_CHECKED } from "@/lib/site";
import type { ResourceLink } from "@/lib/types";

export function FirstWeek({ steps }: { steps: readonly ResourceLink[] }) {
  return (
    <section aria-labelledby="first-week-title" className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">A path, not a pile</p>
          <h2 id="first-week-title" className="mt-1 text-3xl tracking-tight md:text-4xl">
            Your first week, in order
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">Checked {formatAuDateShort(LAST_CHECKED)}</p>
      </div>
      <ol className="mt-5 flex gap-3 overflow-x-auto pb-2">
        {steps.map((link, index) => (
          <li key={link.id} className="w-48 shrink-0 snap-start">
            <ExternalLink
              href={link.url}
              referral={Boolean(link.referral)}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/45"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-primary font-heading text-lg text-primary-foreground">
                {index + 1}
              </span>
              <span className="mt-3 font-heading text-lg leading-snug tracking-tight">{link.title}</span>
              <span className="mt-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">{link.source}</span>
            </ExternalLink>
          </li>
        ))}
      </ol>
    </section>
  );
}
