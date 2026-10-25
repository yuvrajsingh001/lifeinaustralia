import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import type { ResourceLink } from "@/lib/types";
import "./first-week.css";

export function FirstWeek({ steps }: { steps: readonly ResourceLink[] }) {
  return (
    <section id="first-week" aria-labelledby="first-week-title" className="arrival-checklist">
      <p className="arrival-label">Keep this handy</p>
      <h2 id="first-week-title">Your first week,<br /><em>in order.</em></h2>
      <p className="arrival-description">Seven starting points for the admin that comes with arriving.</p>
      <ol className="arrival-steps">
        {steps.map((link, index) => (
          <li key={link.id}>
            <ExternalLink href={link.url} referral={Boolean(link.referral)} className="arrival-step">
              <span className="arrival-number">{String(index + 1).padStart(2, "0")}</span>
              <span><span className="arrival-title">{link.title}</span><span className="arrival-source">{link.source}</span></span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </ExternalLink>
          </li>
        ))}
      </ol>
    </section>
  );
}
