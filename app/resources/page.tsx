import { Breadcrumbs } from "@/components/breadcrumbs";
import { FirstWeek } from "@/components/first-week";
import { HomeExplorer } from "@/components/home-explorer";
import { TopicGrid } from "@/components/topic-grid";
import { topics } from "@/content/topics";
import { getChecklist, getVisibleLinks } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { ToolsGrid } from "@/components/tools-grid";

export const metadata = pageMetadata({ title: "Resources", description: "Find official Australian resources on visas, work, study, renting, health and money, plus a first-week arrival checklist.", path: "/resources" });

export default function ResourcesPage() {
  const links = getVisibleLinks();
  return (
    <div className="resource-page content-page">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }]} />
      <h1 className="mt-6 font-heading text-5xl tracking-tight">Find what you need.</h1>
      <p className="mt-3 mb-7 max-w-xl text-base leading-relaxed text-muted-foreground">Search the resource index or browse by topic. Every link takes you to the original source.</p>
      <HomeExplorer topics={topics} links={links} />
      <section className="mt-12" aria-labelledby="resource-tools-title"><h2 id="resource-tools-title" className="mb-6 text-3xl">Check your pay. Plan your work.</h2><ToolsGrid /></section>
      <section className="mt-12" aria-labelledby="resource-topics-title"><h2 id="resource-topics-title" className="mb-6 font-heading text-3xl">Study, work & arriving</h2><TopicGrid topics={topics.filter((topic) => ["study", "jobs", "visas", "arriving"].includes(topic.slug))} links={links} /></section>
      <section id="everyday-life" className="mt-12 scroll-mt-28" aria-labelledby="everyday-title"><h2 id="everyday-title" className="mb-6 font-heading text-3xl">Everyday life</h2><TopicGrid topics={topics.filter((topic) => !["study", "jobs", "visas", "arriving"].includes(topic.slug))} links={links} /></section>
      <div className="source-callout mt-12 max-w-xl"><FirstWeek steps={getChecklist()} /></div>
    </div>
  );
}
