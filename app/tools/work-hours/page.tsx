import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ExternalLink } from "@/components/external-link";
import { WorkHoursPlanner } from "@/components/work-planners";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata({title:"Fortnight work-hours planner",description:"Add planned work hours across two weeks and compare them with a confirmed limit you enter.",path:"/tools/work-hours"});
export default function WorkHoursPage(){return <div className="content-page tool-detail"><Breadcrumbs items={[{name:"Home",path:"/"},{name:"Tools",path:"/tools"},{name:"Work-hours planner",path:"/tools/work-hours"}]}/><header className="page-banner"><p className="section-label">On-site planner</p><h1>Plan a fortnight of work.</h1><p>Enter paid work hours for two Monday-to-Sunday weeks. Nothing is saved or sent anywhere.</p></header><WorkHoursPlanner/><aside className="source-callout"><h2>Check your conditions first.</h2><p>Use <ExternalLink href="https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online">Home Affairs’ VEVO service</ExternalLink> to check your current visa conditions. Limits and exceptions depend on those conditions, so this planner does not assume one for you.</p><Link href="/topics/visas">Read the visa and work-rights guide →</Link></aside></div>;}
