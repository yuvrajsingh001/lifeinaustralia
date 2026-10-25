import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
export const metadata:Metadata=pageMetadata({title:"Contact",description:"Contact information and updates from Life in Australia.",path:"/contact"});
export default function ContactPage(){return <article className="reading-page content-page"><Breadcrumbs items={[{name:"Home",path:"/"},{name:"Contact",path:"/contact"}]}/><h1>Contact</h1><div className="mt-8 space-y-5"><p>Our public contact inbox is being set up. There is no contact form accepting messages yet.</p><p>In the meantime, explore the <Link href="/resources" className="text-primary underline underline-offset-4">resource index</Link> or read about <Link href="/editorial-policy" className="text-primary underline underline-offset-4">how we choose and check sources</Link>.</p><p>For an urgent question about a visa, pay or another personal situation, use the relevant official service linked in our topic guides.</p></div></article>;}
