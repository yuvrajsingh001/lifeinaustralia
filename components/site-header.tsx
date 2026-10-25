"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Mark } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { topicIcons } from "@/components/topic-icon";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { topics } from "@/content/topics";
import { SITE_NAME } from "@/lib/site";

const linkClass =
  "rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Link href="/" className="mr-auto flex items-center gap-2.5 rounded-lg pr-2">
          <Mark />
          <span className="font-heading text-2xl leading-none tracking-tight italic">{SITE_NAME}</span>
        </Link>

        <div ref={wrapRef} className="relative hidden md:block">
          <Button
            type="button"
            variant="ghost"
            className="h-11 px-3"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            Topics
          </Button>
          {open ? (
            <div
              id={panelId}
              className="absolute right-0 z-50 mt-2 w-[min(40rem,calc(100vw-2rem))] rounded-2xl border border-border bg-popover p-2 shadow-lg"
            >
              <ul className="grid grid-cols-2 gap-1">
                {topics.map((topic) => {
                  const Icon = topicIcons[topic.slug];
                  return (
                    <li key={topic.slug}>
                      <Link
                        href={`/topics/${topic.slug}`}
                        className="flex gap-3 rounded-xl px-3 py-2.5 hover:bg-accent"
                        onClick={() => setOpen(false)}
                      >
                        <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>
                          <span className="block text-sm font-medium">{topic.navTitle}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                            {topic.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>

        <Link href="/articles" className={`${linkClass} hidden md:inline-flex`}>
          Articles
        </Link>
        <Link href="/about" className={`${linkClass} hidden md:inline-flex`}>
          About
        </Link>
        <Link href="/#search" className={`${linkClass} hidden md:inline-flex`}>
          Search
        </Link>
        <ThemeToggle />

        <Sheet>
          <SheetTrigger asChild>
            <Button type="button" variant="outline" size="icon" className="size-11 md:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader>
              <SheetTitle className="font-heading text-2xl italic">{SITE_NAME}</SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 pb-6">
              <SheetClose asChild>
                <Link href="/#search" className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-accent">
                  Search the index
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/articles" className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-accent">
                  Articles
                </Link>
              </SheetClose>
              <p className="px-3 pt-4 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Topics
              </p>
              {topics.map((topic) => {
                const Icon = topicIcons[topic.slug];
                return (
                  <SheetClose asChild key={topic.slug}>
                    <Link
                      href={`/topics/${topic.slug}`}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-base hover:bg-accent"
                    >
                      <Icon aria-hidden="true" className="size-4 text-primary" />
                      {topic.navTitle}
                    </Link>
                  </SheetClose>
                );
              })}
              <p className="px-3 pt-4 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                About this site
              </p>
              <SheetClose asChild>
                <Link href="/about" className="rounded-xl px-3 py-2.5 text-base hover:bg-accent">
                  About
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/editorial-policy" className="rounded-xl px-3 py-2.5 text-base hover:bg-accent">
                  Editorial policy
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/contact" className="rounded-xl px-3 py-2.5 text-base hover:bg-accent">
                  Contact
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/disclaimer" className="rounded-xl px-3 py-2.5 text-base hover:bg-accent">
                  Disclaimer
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/disclosure" className="rounded-xl px-3 py-2.5 text-base hover:bg-accent">
                  Affiliate disclosure
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link href="/privacy" className="rounded-xl px-3 py-2.5 text-base hover:bg-accent">
                  Privacy
                </Link>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
