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
            <li key={item.slug} className="quay-rise" style={{ animationDelay: `${index * 40}ms` }}>
              <Link
                href={`/topics/${item.slug}`}
                className={`flex h-full flex-col rounded-3xl p-5 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0 ${tone.tile}`}
              >
                <span className="flex items-center justify-between">
                  <span className={`flex size-12 items-center justify-center rounded-2xl ${tone.icon}`}>
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="font-heading text-lg tabular-nums opacity-70">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <span className="mt-5 font-heading text-3xl leading-[1.1] tracking-tight">{item.title}</span>
                <span className="mt-2 text-sm leading-relaxed opacity-80">{item.description}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                  {count} links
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
