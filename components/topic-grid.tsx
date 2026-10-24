import Link from "next/link";
import { topicIcons } from "@/components/topic-icon";
import type { ResourceLink, Topic } from "@/lib/types";

export function TopicGrid({ topics, links }: { topics: readonly Topic[]; links: readonly ResourceLink[] }) {
  return (
    <nav aria-label="Topics" className="mt-10">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((item, index) => {
          const Icon = topicIcons[item.slug];
          const count = links.filter((link) => link.topic === item.slug).length;
          return (
            <li key={item.slug} className="quay-rise" style={{ animationDelay: `${index * 40}ms` }}>
              <Link
                href={`/topics/${item.slug}`}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/45 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-heading text-sm text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="mt-4 font-heading text-[1.65rem] leading-[1.15] tracking-tight">{item.title}</span>
                <span className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                <span className="mt-4 text-sm font-medium text-primary">{count} links</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
