"use client";

import { useState, type FormEvent } from "react";
import { NewsletterConsent } from "@/components/newsletter-consent";
import {
  HONEYPOT_FIELD,
  NEWSLETTER_INTERESTS,
  NEWSLETTER_MESSAGES,
  publicNewsletterMessage,
  type NewsletterSource,
} from "@/lib/newsletter";

export function NewsletterForm({ source }: { source: NewsletterSource }) {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(NEWSLETTER_MESSAGES.loading);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          interest,
          source,
          [HONEYPOT_FIELD]: honeypot,
        }),
      });
      let raw: unknown;
      try {
        raw = (await response.json()) as { message?: unknown };
      } catch {
        raw = null;
      }
      const text = publicNewsletterMessage(response.status, raw && typeof raw === "object" && "message" in raw ? raw.message : null);
      setMessage(text);
    } catch {
      setMessage(NEWSLETTER_MESSAGES.upstream);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="newsletter-signup" onSubmit={onSubmit} noValidate>
      <label className="signup-field" htmlFor="newsletter-email">
        Email
        <input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className="signup-field" htmlFor="newsletter-interest">
        Interest <span className="signup-optional">(optional)</span>
        <select id="newsletter-interest" name="interest" value={interest} onChange={(event) => setInterest(event.target.value)}>
          <option value="">No preference</option>
          {NEWSLETTER_INTERESTS.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <div className="signup-honeypot" aria-hidden="true">
        <label>
          Company website
          <input
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </label>
      </div>
      <NewsletterConsent />
      <button className="letter-button" type="submit" disabled={pending}>
        Subscribe
      </button>
      <p className="signup-status" role="status">
        {message}
      </p>
    </form>
  );
}
