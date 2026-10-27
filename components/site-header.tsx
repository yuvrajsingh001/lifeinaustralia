"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SiteSearch } from "@/components/site-search";
import type { SearchEntry } from "@/lib/search";
import { BrandLogo } from "@/components/logo";
import { Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { topics } from "@/content/topics";
import { SITE_NAME } from "@/lib/site";

const navigation = [
  { title: "Study", href: "/topics/study" },
  { title: "Work", href: "/topics/jobs" },
  { title: "Everyday life", href: "/everyday" },
  { title: "Visas", href: "/topics/visas" },
  { title: "Arrival checklist", href: "/topics/arriving" },
  { title: "Resources", href: "/resources" },
  { title: "Tools", href: "/tools" },
  { title: "Offers", href: "/offers" },
];

export function SiteHeader({ searchEntries }: { searchEntries: readonly SearchEntry[] }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchPanelRef = useRef<HTMLElement>(null);

  function closeSearch() {
    setSearchOpen(false);
    searchTriggerRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!searchOpen) return;
    searchPanelRef.current?.querySelector<HTMLInputElement>('input[type="search"]')?.focus({ preventScroll: true });
    function onOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setSearchOpen(false);
    }
    document.addEventListener("pointerdown", onOutsidePointer);
    return () => document.removeEventListener("pointerdown", onOutsidePointer);
  }, [searchOpen]);

  return (
    <header ref={headerRef} className="site-header sticky top-0 z-40 border-b border-border bg-background" onKeyDown={(event) => {
      if (event.key === "Escape" && searchOpen) { event.preventDefault(); closeSearch(); }
    }} onClickCapture={(event) => {
      if ((event.target as HTMLElement).closest("a")) setSearchOpen(false);
    }}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-1 px-[22px] md:px-8">
        <Link href="/" className="mr-auto flex items-center gap-2.5 pr-2">
          <BrandLogo />
        </Link>
        <nav aria-label="Main navigation" className="mr-3 hidden items-center xl:flex">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="px-3 py-3 text-sm text-foreground/80 transition-colors hover:text-primary">{item.title}</Link>)}
        </nav>
        <button ref={searchTriggerRef} type="button" aria-label="Search the site" aria-expanded={searchOpen} aria-controls="header-search-panel" onClick={() => setSearchOpen(open => !open)} className="inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Search className="size-5" aria-hidden="true" /></button>
        <ThemeToggle />
        <Link href="/newsletter" className="header-letter-link ml-3 hidden bg-[#2144D8] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1734B7] 2xl:inline-flex">The Life Letter ↗</Link>
        <Sheet onOpenChange={(open) => { if (open) setSearchOpen(false); }}>
          <SheetTrigger asChild><Button type="button" variant="outline" size="icon" className="size-11 xl:hidden" aria-label="Open menu"><Menu /></Button></SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader><SheetTitle className="font-heading text-2xl">{SITE_NAME}</SheetTitle></SheetHeader>
            <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-6">
              {navigation.map((item) => <SheetClose asChild key={item.href}><Link href={item.href} className="px-3 py-3 text-base font-medium hover:bg-accent">{item.title}</Link></SheetClose>)}
              <p className="px-3 pt-6 pb-2 text-xs tracking-wide text-muted-foreground uppercase">More topics</p>
              {topics.filter((topic) => !["study", "jobs", "visas", "arriving"].includes(topic.slug)).map((topic) => <SheetClose asChild key={topic.slug}><Link href={`/topics/${topic.slug}`} className="px-3 py-2.5 text-sm hover:bg-accent">{topic.navTitle}</Link></SheetClose>)}
              <div className="mt-4 border-t border-border pt-3">
                <SheetClose asChild><Link href="/topics/arriving" className="block px-3 py-3 text-sm font-semibold text-primary">New here? Arrival guide ↗</Link></SheetClose>
                <SheetClose asChild><Link href="/about" className="block px-3 py-2.5 text-sm hover:bg-accent">About us</Link></SheetClose>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      {searchOpen && <section ref={searchPanelRef} id="header-search-panel" aria-label="Site search" className="site-search-panel">
        <div className="mx-auto max-w-3xl px-[22px] py-5 md:px-8">
          <div className="mb-4 flex items-center justify-between gap-4"><p className="text-sm font-semibold text-muted-foreground">Find your next step</p><button type="button" onClick={closeSearch} aria-label="Close search" className="inline-flex size-11 items-center justify-center rounded-md hover:bg-accent"><X className="size-5" aria-hidden="true" /></button></div>
          <SiteSearch entries={searchEntries} onSelect={() => setSearchOpen(false)} />
        </div>
      </section>}
    </header>
  );
}
