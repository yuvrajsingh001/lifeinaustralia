import { CANONICAL_SITE_URL } from "@/lib/site";

/** Options shown in the signup form. The slug is stored as utm_medium; the label is the custom field value. */
export const NEWSLETTER_INTERESTS = [
  { slug: "student", label: "Student" },
  { slug: "graduate-485", label: "485 graduate" },
  { slug: "working-holiday", label: "Working holiday" },
  { slug: "other", label: "Other" },
] as const;

export type InterestSlug = (typeof NEWSLETTER_INTERESTS)[number]["slug"];

export const NEWSLETTER_SOURCES = ["home", "article", "newsletter"] as const;
export type NewsletterSource = (typeof NEWSLETTER_SOURCES)[number];

/** Off-screen field. A filled value is treated as a bot and is not sent to Beehiiv. */
export const HONEYPOT_FIELD = "company_website";

/**
 * Beehiiv only keeps a custom field that already exists on the publication.
 * utm_medium stores the same choice either way.
 */
export const INTEREST_CUSTOM_FIELD = "Interest";

export const NEWSLETTER_MESSAGES = {
  invalidEmail: "Enter a valid email address.",
  invalidInterest: "Choose a listed interest, or leave it blank.",
  invalidForm: "Reload the page and try again.",
  rateLimit: "Please wait a few minutes and try again.",
  closed: "Subscriptions are not open yet.",
  upstream: "We couldn't subscribe you just now. Please try again in a minute.",
  success: "Check your inbox to confirm your subscription.",
  loading: "Subscribing…",
  soon: "The Life Letter is coming soon. No email is collected yet.",
} as const;

const KNOWN_MESSAGES = new Set<string>(Object.values(NEWSLETTER_MESSAGES));

/** Ignore any text that did not come from our own message list. */
export function publicNewsletterMessage(status: number, raw: unknown): string {
  if (typeof raw === "string" && KNOWN_MESSAGES.has(raw) && raw !== NEWSLETTER_MESSAGES.loading && raw !== NEWSLETTER_MESSAGES.soon) {
    return raw;
  }
  if (status >= 200 && status < 300) return NEWSLETTER_MESSAGES.success;
  if (status === 400) return NEWSLETTER_MESSAGES.invalidEmail;
  if (status === 429) return NEWSLETTER_MESSAGES.rateLimit;
  if (status === 503) return NEWSLETTER_MESSAGES.closed;
  return NEWSLETTER_MESSAGES.upstream;
}

export function isInterestSlug(value: string): value is InterestSlug {
  return NEWSLETTER_INTERESTS.some((item) => item.slug === value);
}

export function isNewsletterSource(value: string): value is NewsletterSource {
  return (NEWSLETTER_SOURCES as readonly string[]).includes(value);
}

/** Practical check. The provider still has the final say. */
export function isValidEmail(value: string): boolean {
  const email = value.trim();
  if (email.length < 3 || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export type SubscriptionPayload = {
  email: string;
  reactivate_existing: false;
  send_welcome_email: false;
  /** Forces a confirmation email for this request, even if the publication default is off. */
  double_opt_override: "on";
  utm_source: "life-in-australia";
  utm_medium: InterestSlug | "unspecified";
  utm_campaign: NewsletterSource;
  referring_site: string;
  custom_fields?: [{ name: typeof INTEREST_CUSTOM_FIELD; value: string }];
};

export function buildSubscriptionBody(input: {
  email: string;
  interest: InterestSlug | "";
  source: NewsletterSource;
}): SubscriptionPayload {
  const interest = input.interest ? NEWSLETTER_INTERESTS.find((item) => item.slug === input.interest) : undefined;
  const payload: SubscriptionPayload = {
    email: input.email.trim(),
    reactivate_existing: false,
    send_welcome_email: false,
    double_opt_override: "on",
    utm_source: "life-in-australia",
    utm_medium: interest?.slug ?? "unspecified",
    utm_campaign: input.source,
    referring_site: CANONICAL_SITE_URL,
  };
  if (interest) {
    payload.custom_fields = [{ name: INTEREST_CUSTOM_FIELD, value: interest.label }];
  }
  return payload;
}
