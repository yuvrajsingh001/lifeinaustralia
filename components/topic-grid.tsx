import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { topicIcons } from "@/components/topic-icon";
import { topicTones } from "@/components/topic-tone";
import type { ResourceLink, Topic } from "@/lib/types";

export function TopicGrid({ topics, links }: { topics: readonly Topic[]; links: readonly ResourceLink[] }) {
  return (
    <nav aria-label="Topics">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((item, index) => {
          const Icon = topicIcons[item.slug];
          const tone = topicTones[item.slug];
          const count = links.filter((link) => link.topic === item.slug).length;
          return (
            <li key={item.slug} className="rise-in" style={{ animationDelay: `${index * 40}ms` }}>
              <Link
                href={`/topics/${item.slug}`}
                className="topic-tile group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex items-center justify-between">
                  <span className={`flex size-12 items-center justify-center rounded-2xl ${tone.icon}`}>
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <ArrowRight aria-hidden="true" className="size-5 text-primary transition-transform motion-safe:group-hover:translate-x-1" />
                </span>
                <span className="mt-5 text-xl font-semibold leading-tight tracking-tight">{item.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                  Explore {count} resources
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
