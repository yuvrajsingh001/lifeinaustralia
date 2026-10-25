import Link from "next/link";
import { ArrowUpRight, Calculator, Clock3, ShieldCheck, Wallet } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { communityTools, type CommunityTool } from "@/content/tools";
import type { TopicSlug } from "@/lib/types";

const icons = {"minimum-pay":Wallet,"visa-conditions":ShieldCheck,"work-hours":Clock3,"gross-pay":Calculator};
function ToolContent({tool}:{tool:CommunityTool}) {
  const Icon=icons[tool.id as keyof typeof icons];
  return <><span className="tool-card-top"><Icon size={25} aria-hidden="true"/><span>{tool.kind === "official" ? "Official tool ↗" : "On-site tool"}</span></span><h3>{tool.title}</h3><p>{tool.description}</p><span className="tool-card-bottom">{tool.provider}<ArrowUpRight size={19} aria-hidden="true"/></span></>;
}
export function ToolsGrid({topic}:{topic?:TopicSlug}) {
  const tools=topic?communityTools.filter(tool=>tool.topics.includes(topic)):communityTools;
  return <div className="tools-grid">{tools.map(tool=>tool.kind === "official" ? <ExternalLink key={tool.id} href={tool.href} className="tool-card"><ToolContent tool={tool}/></ExternalLink> : <Link key={tool.id} href={tool.href} className="tool-card"><ToolContent tool={tool}/></Link>)}</div>;
}
export function TopicTools({topic}:{topic:TopicSlug}) {
  if(!communityTools.some(tool=>tool.topics.includes(topic))) return null;
  return <section className="topic-tools" aria-labelledby="topic-tools-title"><div className="tools-heading"><div><p className="section-label">Put it into practice</p><h2 id="topic-tools-title">Tools for this topic</h2></div><Link href="/tools">All tools →</Link></div><ToolsGrid topic={topic}/></section>;
}
