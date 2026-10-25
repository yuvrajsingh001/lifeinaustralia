"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Check, X } from "lucide-react";

const looks = [
  { id: "electric", name: "Electric", description: "Blue + lemon / Arial", color: "#2144D8", accent: "#FFF19B" },
  { id: "festival", name: "Festival", description: "Purple + apricot / Trebuchet", color: "#692BB9", accent: "#FFBE8A" },
  { id: "surf", name: "Surf", description: "Orange + sky / Arial Black", color: "#C64315", accent: "#BDE9FF" },
  { id: "campus", name: "Campus", description: "Teal + peach / Verdana", color: "#006C62", accent: "#FFC6AD" },
] as const;
const listeners = new Set<() => void>();
function readReview() {
  const params = new URLSearchParams(window.location.search);
  const look = looks.some((item) => item.id === params.get("look")) ? params.get("look") : "electric";
  return JSON.stringify([look, params.get("review") === "1"]);
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => { listeners.delete(listener); window.removeEventListener("popstate", listener); };
}
function updateReview(look: string, visible: boolean) {
  const url = new URL(window.location.href);
  url.searchParams.set("look", look);
  if (visible) url.searchParams.set("review", "1");
  else url.searchParams.delete("review");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  listeners.forEach((listener) => listener());
}

export function HomeDesignReview() {
  const snapshot = useSyncExternalStore(subscribe, readReview, () => JSON.stringify(["electric", false]));
  const [selected, visible] = JSON.parse(snapshot) as [string, boolean];
  useEffect(() => {
    document.documentElement.dataset.homeLook = selected;
    return () => { delete document.documentElement.dataset.homeLook; };
  }, [selected]);

  if (!visible) return null;
  return (
    <aside className="home-review" aria-label="Homepage design variants">
      <div className="home-review-heading"><div><strong>Homepage colour & type review</strong><p>Same content and layout. Choose a look to compare.</p></div><button type="button" aria-label="Hide design controls" onClick={() => updateReview(selected, false)}><X size={17} /></button></div>
      <div className="home-review-options" role="group" aria-label="Choose a design variant">
        {looks.map((look) => <button key={look.id} type="button" aria-pressed={selected === look.id} onClick={() => updateReview(look.id, true)}><span className="home-review-swatch" style={{background:look.color}}><span style={{background:look.accent}} /></span><span><strong>{look.name}</strong><small>{look.description}</small></span>{selected === look.id ? <Check size={16} aria-hidden="true" /> : null}</button>)}
      </div>
      <p className="home-review-note" aria-live="polite">Viewing {looks.find((look) => look.id === selected)?.name}. Review only — this does not change the rest of the website.</p>
    </aside>
  );
}
