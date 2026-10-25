import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Mark } from "@/components/logo";
import { ExternalLink } from "@/components/external-link";
import { newsletterSignupUrl } from "@/lib/brand";

export function NewsletterAction({ preview = false }: { preview?: boolean }) {
  const signupUrl = newsletterSignupUrl();
  if (signupUrl) {
    return <ExternalLink href={signupUrl} className="letter-button">Subscribe for free <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>;
  }
  return preview
    ? <p className="letter-status">Subscriptions open soon. This is a preview edition.</p>
    : <Link href="/newsletter" className="letter-button">Preview the letter <ArrowRight size={17} aria-hidden="true" /></Link>;
}

export function NewsletterPanel() {
  const open = Boolean(newsletterSignupUrl());
  return (
    <section className="life-letter" aria-labelledby="letter-title">
      <div className="letter-art" aria-hidden="true"><div className="letter-stamp"><Mark inverse /><span>LIFE IN<br />AUSTRALIA</span></div><span className="letter-postmark">STUDY. WORK.<br />LIVE AUSTRALIA.</span><div className="letter-envelope" /><span className="letter-art-label">Good things, delivered monthly.</span></div>
      <div className="letter-copy"><p className="home-kicker">Your monthly Australia update</p><h2 id="letter-title">The Life Letter.</h2><p>Good reads, useful services and things to know about living here. Straight to your inbox, once a month.</p><NewsletterAction /><span className="letter-fineprint">{open ? "Free to read. Unsubscribe whenever you like." : "First issue in the works. Take a look at the format."}</span></div>
    </section>
  );
}
