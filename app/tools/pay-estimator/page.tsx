import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ExternalLink } from "@/components/external-link";
import { PayEstimator } from "@/components/work-planners";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata({title:"Gross pay estimator",description:"Estimate weekly gross pay from your own hourly rate and paid hours, with a link to Fair Work for minimum-rate checks.",path:"/tools/pay-estimator"});
export default function PayPage(){return <div className="content-page tool-detail"><Breadcrumbs items={[{name:"Home",path:"/"},{name:"Tools",path:"/tools"},{name:"Pay estimator",path:"/tools/pay-estimator"}]}/><header className="page-banner"><p className="section-label">On-site calculator</p><h1>What could your week add up to?</h1><p>Use your confirmed hourly rate and paid hours to get a simple estimate before tax.</p></header><PayEstimator/><aside className="source-callout"><h2>Looking for your minimum rate?</h2><p>Use the <ExternalLink href="https://calculate.fairwork.gov.au/">Fair Work Pay and Conditions Tool</ExternalLink> for award rates, penalties and allowances. A single national rate does not describe every employee’s entitlement.</p><Link href="/topics/jobs">Read the work and pay guide →</Link></aside></div>;}
