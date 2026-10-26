import { newsletterSignupUrl } from "@/lib/brand";

const PUBLICATION_ID = /^pub_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMBED_HOSTS = new Set(["embeds.beehiiv.com", "subscribe-forms.beehiiv.com"]);

/** Attempts that would call Beehiiv. Each serverless instance has its own map, and a cold start clears it. */
export const NEWSLETTER_RATE_LIMIT = 5;
export const NEWSLETTER_RATE_WINDOW_MS = 10 * 60 * 1000;

const attempts = new Map<string, number[]>();

export function resetNewsletterRateLimit(): void {
  attempts.clear();
}

export function allowNewsletterAttempt(ip: string, now = Date.now()): boolean {
  const recent = (attempts.get(ip) ?? []).filter((stamp) => now - stamp < NEWSLETTER_RATE_WINDOW_MS);
  if (recent.length >= NEWSLETTER_RATE_LIMIT) {
    attempts.set(ip, recent);
    return false;
  }
  recent.push(now);
  attempts.set(ip, recent);
  return true;
}

export function newsletterClientIp(request: Request): string {
  const first = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  if (!first) return "unknown";
  return first.slice(0, 80);
}

export function beehiivConfig(): { apiKey: string; publicationId: string } | null {
  const apiKey = process.env.BEEHIIV_API_KEY?.trim() ?? "";
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID?.trim() ?? "";
  if (!apiKey || !PUBLICATION_ID.test(publicationId)) return null;
  return { apiKey, publicationId };
}

export type NewsletterMode =
  | { mode: "api" }
  | { mode: "embed"; url: string }
  | { mode: "hosted"; url: string }
  | { mode: "soon" };

/** API keys win. A public HTTPS URL is the fallback. Anything else collects no email. */
export function newsletterMode(): NewsletterMode {
  if (beehiivConfig()) return { mode: "api" };
  const url = newsletterSignupUrl();
  if (!url) return { mode: "soon" };
  const host = new URL(url).hostname;
  if (EMBED_HOSTS.has(host)) return { mode: "embed", url };
  return { mode: "hosted", url };
}
