import { Mark } from "@/components/logo";
import { NewsletterSignup } from "@/components/newsletter-signup";

export function NewsletterPanel() {
  return (
    <section className="life-letter" aria-labelledby="letter-title">
      <div className="letter-art" aria-hidden="true"><div className="letter-stamp"><Mark inverse /><span>LIFE IN<br />AUSTRALIA</span></div><span className="letter-postmark">STUDY. WORK.<br />LIVE AUSTRALIA.</span><div className="letter-envelope" /><span className="letter-art-label">Good things, delivered monthly.</span></div>
      <div className="letter-copy"><p className="home-kicker">Your monthly Australia update</p><h2 id="letter-title">The Life Letter.</h2><p>Good reads, useful services and things to know about living here. Straight to your inbox, once a month.</p><NewsletterSignup source="home" /></div>
    </section>
  );
}
