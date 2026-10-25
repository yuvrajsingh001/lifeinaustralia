"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";
import { FinanceWarning } from "@/components/finance-warning";
import { LinkCard } from "@/components/link-card";
import { topicIcons } from "@/components/topic-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ResourceLink, Topic } from "@/lib/types";

const SERVER_FILTER = JSON.stringify(["", "all"]);
const listeners = new Set<() => void>();

function readFilter() {
  const params = new URLSearchParams(window.location.search);
  return JSON.stringify([params.get("q") ?? "", params.get("topic") ?? "all"]);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function writeFilter(nextQuery: string, nextTopic: string) {
  const url = new URL(window.location.href);
  if (nextQuery.trim()) url.searchParams.set("q", nextQuery);
  else url.searchParams.delete("q");
  if (nextTopic !== "all") url.searchParams.set("topic", nextTopic);
  else url.searchParams.delete("topic");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  for (const listener of listeners) listener();
}

export function HomeSearchShortcuts() {
  const shortcuts = [
    { title: "Apply for a tax file number", query: "TFN" },
    { title: "Understand your work rights", query: "work" },
    { title: "Find renting information", query: "bond" },
  ];

  return (
    <>
      <span>Often looked up</span>
      {shortcuts.map((item) => (
        <button key={item.query} type="button" onClick={() => {
          writeFilter(item.query, "all");
          document.getElementById("site-search")?.focus({ preventScroll: true });
        }}>
          {item.title} <ArrowUpRight size={12} aria-hidden="true" />
        </button>
      ))}
    </>
  );
}

export function HomeExplorer({ topics, links }: { topics: readonly Topic[]; links: readonly ResourceLink[] }) {
  const snapshot = useSyncExternalStore(subscribe, readFilter, () => SERVER_FILTER);
  const [query, topic] = JSON.parse(snapshot) as [string, string];

  const activeTopic = topics.find((item) => item.slug === topic);
  const filtering = query.trim().length > 0 || topic !== "all";

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return links.filter((link) => {
      if (topic !== "all" && link.topic !== topic) return false;
      if (!needle) return topic !== "all";
      const topicName = topics.find((item) => item.slug === link.topic);
      const haystack = [link.title, link.summary, link.source, link.group, topicName?.title, topicName?.navTitle]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [links, query, topic, topics]);

  return (
    <div id="search" className="resource-search scroll-mt-24">
      <form role="search" className="relative" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="site-search" className="sr-only">
          Search links and topics
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="site-search"
          type="search"
          value={query}
          placeholder="Try TFN, OSHC, points test, bond"
          autoComplete="off"
          className="h-14 rounded-2xl border-foreground/15 bg-card pl-11 text-base shadow-sm md:text-base"
          onChange={(event) => {
            writeFilter(event.target.value, topic);
          }}
        />
      </form>

      <div className="mt-3 -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        <Button
          type="button"
          variant={topic === "all" ? "default" : "outline"}
          className="h-10 shrink-0 rounded-full px-3.5"
          aria-pressed={topic === "all"}
          onClick={() => {
            writeFilter(query, "all");
          }}
        >
          All topics
        </Button>
        {topics.map((item) => {
          const Icon = topicIcons[item.slug];
          return (
            <Button
              key={item.slug}
              type="button"
              variant={topic === item.slug ? "default" : "outline"}
              className="h-10 shrink-0 rounded-full px-3.5"
              aria-pressed={topic === item.slug}
              onClick={() => {
                writeFilter(query, topic === item.slug ? "all" : item.slug);
              }}
            >
              <Icon aria-hidden="true" className="size-3.5" />
              {item.navTitle}
            </Button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtering ? `${results.length} matching links` : `${links.length} links in the index`}
      </p>

      {filtering ? (
        <div className="mt-6">
          {activeTopic?.finance ? (
            <div className="mb-4">
              <FinanceWarning />
            </div>
          ) : null}
          {results.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-sm text-muted-foreground">
              Nothing matches “{query.trim() || activeTopic?.title}”. Try TFN, OSHC, or bond.
            </p>
          ) : (
            <ul className="space-y-3">
              {results.map((link) => (
                <li key={link.id}>
                  <LinkCard link={link} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

    </div>
  );
}
