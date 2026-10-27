import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Mark } from "@/components/logo";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { pageMetadata } from "@/lib/metadata";
import "../community.css";

export const metadata = pageMetadata({ title: "The Life Letter", description: "Monthly community updates on studying, working and living in Australia. Preview the Life in Australia newsletter.", path: "/newsletter" });

export default function NewsletterPage() {
  return (
    <div className="community-page">
      <Breadcrumbs items={[{name:"Home",path:"/"},{name:"The Life Letter",path:"/newsletter"}]} />
      <header className="community-heading"><p className="community-kicker">Guides / Finds / Updates</p><h1>The Life Letter.</h1><p>A monthly roundup of practical guides, useful services and everyday discoveries from Life in Australia.</p><NewsletterSignup source="newsletter" /></header>
      <article className="letter-preview" aria-labelledby="preview-title">
        <div className="letter-preview-header"><Mark /><span>LIFE IN AUSTRALIA </span><span className="preview-badge">Preview edition</span></div>
        <p className="community-kicker">A taste of what’s to come</p><h2 id="preview-title">Getting settled,<br /><em>one thing at a time.</em></h2>
        <p>Welcome to The Life Letter. This is where we collect useful things that are easy to miss when you are new to Australia.</p>
        <p>Each month, expect a few good reads, something to explore, and a useful find with a clear explanation of why it’s included.</p>
        <section><span className="community-kicker">01 / Get something sorted</span><h3>Start with the arrival essentials.</h3><p>Our arrival guide collects the official pages for health cover, a digital identity and your tax file number.</p><Link href="/topics/arriving">Read the arrival guide <ArrowUpRight size={15} aria-hidden="true" /></Link></section>
        <section><span className="community-kicker">02 / Know where to look</span><h3>Your rights at work.</h3><p>Keep the Fair Work and government resources in the jobs guide handy when you’re looking for work or checking your payslip.</p><Link href="/topics/jobs">Find the official work resources <ArrowUpRight size={15} aria-hidden="true" /></Link></section>
        <section><span className="community-kicker">03 / A useful find</span><h3>Useful first. Commercial links labelled.</h3><p>Some future editions may include affiliate recommendations. Every commercial link will be labelled, with a reason for including it. Official resources remain free to read.</p><Link href="/useful-finds">How useful finds work <ArrowUpRight size={15} aria-hidden="true" /></Link></section>
        <div className="letter-signoff"><p>Until next time,</p><strong>Life in Australia</strong><span>Life in Australia / Brisbane</span></div>
      </article>
      <p className="community-footnote">This is a format preview, not a dated news briefing. <Link href="/privacy">Privacy</Link> · <Link href="/disclosure">Affiliate disclosure</Link></p>
    </div>
  );
}
