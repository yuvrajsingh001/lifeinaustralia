"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { Input } from "@/components/ui/input";
import { searchEntries, type SearchEntry } from "@/lib/search";

export function SiteSearch({ entries, onSelect }: { entries: readonly SearchEntry[]; onSelect?: () => void }) {
  const [query, updateQuery] = useState("");
  const results = searchEntries(entries, query);
  return <div>
    <form role="search" onSubmit={event => event.preventDefault()}>
      <label htmlFor="global-search" className="mb-2 block text-sm font-semibold">Search the site</label>
      <div className="flex items-center gap-3"><div className="relative flex-1"><Search aria-hidden="true" className="absolute top-3.5 left-3 size-5 text-muted-foreground"/><Input id="global-search" name="q" type="search" value={query} onChange={event => updateQuery(event.target.value)} placeholder="Try TFN, renting or work hours" className="h-12 pl-10"/></div>{query && <button type="button" onClick={() => { updateQuery(""); document.getElementById("global-search")?.focus(); }} className="px-3 py-3 text-sm font-semibold text-primary">Clear</button>}</div>
    </form>
    <p role="status" className="mt-5 text-sm text-muted-foreground">{query.trim() ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query.trim()}”` : "Search guides, topics, resources and tools."}</p>
    {!query.trim() && <div className="mt-5 flex flex-wrap items-center gap-2"><span className="mr-1 text-sm">Popular searches</span>{["TFN","renting","work hours","visa"].map(term => <button key={term} type="button" onClick={() => updateQuery(term)} className="rounded-full border border-border px-4 py-2 text-sm hover:bg-accent">{term}</button>)}</div>}
    {query.trim() && !results.length && <div className="mt-6 rounded-xl border border-dashed border-border p-6"><h2 className="text-xl">No matches yet</h2><p className="mt-2 text-muted-foreground">Try fewer words or a different term, or <Link href="/resources" className="text-primary underline">browse all resources</Link>.</p></div>}
    <ul className="mt-6 space-y-3" onClick={event => { if ((event.target as HTMLElement).closest("a")) onSelect?.(); }}>
      {results.map(entry => {
        const content = <><span className="text-xs font-semibold tracking-wide text-primary uppercase">{entry.kind}{entry.referral ? " · Referral link" : ""}</span><h2 className="mt-1 text-xl">{entry.title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.description}</p></>;
        const className = "block rounded-xl border border-border p-5 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
        return <li key={entry.id}>{entry.href.startsWith("https://") ? <ExternalLink href={entry.href} referral={entry.referral} className={className}>{content}</ExternalLink> : <Link href={entry.href} className={className}>{content}</Link>}</li>;
      })}
    </ul>
  </div>;
}
