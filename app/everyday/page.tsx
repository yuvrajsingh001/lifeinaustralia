import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ReadingSection } from "@/components/reading-section";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({title:"Everyday life",description:"Practical guides to renting, household budgets, getting around and enjoying life in Australia.",path:"/everyday"});
export default function EverydayPage() {
  return <div className="content-page"><Breadcrumbs items={[{name:"Home",path:"/"},{name:"Everyday life",path:"/everyday"}]} /><header className="page-banner"><p className="section-label">Life beyond the paperwork</p><h1>Everyday life.</h1><p>Find somewhere to live, settle into a routine and get to know the place you now call home.</p></header><ReadingSection section="everyday" /><section className="source-callout"><h2>Go deeper on the essentials</h2><nav className="everyday-topics" aria-label="Everyday topics">{[["Housing & renting","housing"],["Banking & transfers","banking"],["Health & cover","health"],["Transport & driving","transport"]].map(([label,slug])=><Link href={`/topics/${slug}`} key={slug}>{label} ↗</Link>)}</nav></section></div>;
}
