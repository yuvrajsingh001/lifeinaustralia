import Link from "next/link";
import { NewsletterConsent } from "@/components/newsletter-consent";
import { NewsletterForm } from "@/components/newsletter-form";
import { NEWSLETTER_INTERESTS, NEWSLETTER_MESSAGES, type NewsletterSource } from "@/lib/newsletter";
import { newsletterMode } from "@/lib/newsletter-server";

function HostedSignup({ action, source }: { action: string; source: NewsletterSource }) {
  return (
    <form className="newsletter-signup" method="get" action={action}>
      <label className="signup-field" htmlFor={`newsletter-email-${source}`}>
        Email
        <input id={`newsletter-email-${source}`} name="email" type="email" autoComplete="email" required />
      </label>
      <label className="signup-field" htmlFor={`newsletter-interest-${source}`}>
        Interest <span className="signup-optional">(optional)</span>
        <select id={`newsletter-interest-${source}`} name="interest" defaultValue="">
          <option value="">No preference</option>
          {NEWSLETTER_INTERESTS.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <NewsletterConsent />
      <button className="letter-button" type="submit">
        Subscribe
      </button>
    </form>
  );
}

function SignupBody({ source }: { source: NewsletterSource }) {
  const mode = newsletterMode();
  if (mode.mode === "api") return <NewsletterForm source={source} />;
  if (mode.mode === "hosted") return <HostedSignup action={mode.url} source={source} />;
  if (mode.mode === "embed") {
    return (
      <div className="newsletter-signup">
        <NewsletterConsent />
        <iframe className="signup-embed" src={mode.url} title="The Life Letter signup" loading="lazy" />
      </div>
    );
  }
  return (
    <div className="newsletter-signup">
      <p className="signup-soon">{NEWSLETTER_MESSAGES.soon}</p>
      {source === "newsletter" ? null : (
        <p className="signup-preview">
          <Link href="/newsletter">Read the preview</Link>
        </p>
      )}
    </div>
  );
}

export function NewsletterSignup({ source }: { source: NewsletterSource }) {
  if (source !== "article") return <SignupBody source={source} />;
  return (
    <section className="newsletter-followup" aria-labelledby="article-letter-title">
      <h2 id="article-letter-title">The Life Letter</h2>
      <p className="newsletter-followup-lead">Practical notes for new arrivals, by email.</p>
      <SignupBody source={source} />
    </section>
  );
}
