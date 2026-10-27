import {
  buildSubscriptionBody,
  HONEYPOT_FIELD,
  isInterestSlug,
  isNewsletterSource,
  isValidEmail,
  NEWSLETTER_MESSAGES,
  type InterestSlug,
} from "@/lib/newsletter";
import { allowNewsletterAttempt, beehiivConfig, newsletterClientIp } from "@/lib/newsletter-server";

function json(body: { ok: boolean; message: string }, status = 200): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

const SUCCESS = { ok: true, message: NEWSLETTER_MESSAGES.success };

async function discard(response: Response): Promise<void> {
  try {
    await response.arrayBuffer();
  } catch {
    // The status is enough. Never log the provider body or the API key.
  }
}

export async function POST(request: Request): Promise<Response> {
  const rawLength = request.headers.get("content-length");
  if (rawLength && Number(rawLength) > 4000) {
    return json({ ok: false, message: NEWSLETTER_MESSAGES.invalidForm }, 400);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, message: NEWSLETTER_MESSAGES.invalidEmail }, 400);
  }
  if (!payload || typeof payload !== "object") {
    return json({ ok: false, message: NEWSLETTER_MESSAGES.invalidEmail }, 400);
  }

  const body = payload as Record<string, unknown>;
  const honeypot = typeof body[HONEYPOT_FIELD] === "string" ? body[HONEYPOT_FIELD].trim() : "";
  if (honeypot) return json(SUCCESS);

  const email = typeof body.email === "string" ? body.email : "";
  if (!isValidEmail(email)) return json({ ok: false, message: NEWSLETTER_MESSAGES.invalidEmail }, 400);

  const interestRaw = typeof body.interest === "string" ? body.interest : "";
  if (interestRaw && !isInterestSlug(interestRaw)) {
    return json({ ok: false, message: NEWSLETTER_MESSAGES.invalidInterest }, 400);
  }

  const sourceRaw = typeof body.source === "string" ? body.source : "";
  if (!isNewsletterSource(sourceRaw)) return json({ ok: false, message: NEWSLETTER_MESSAGES.invalidForm }, 400);

  const config = beehiivConfig();
  if (!config) return json({ ok: false, message: NEWSLETTER_MESSAGES.closed }, 503);

  if (!allowNewsletterAttempt(newsletterClientIp(request))) {
    return json({ ok: false, message: NEWSLETTER_MESSAGES.rateLimit }, 429);
  }

  const subscription = buildSubscriptionBody({
    email,
    interest: interestRaw as InterestSlug | "",
    source: sourceRaw,
  });

  let upstream: Response;
  try {
    upstream = await fetch(
      `https://api.beehiiv.com/v2/publications/${encodeURIComponent(config.publicationId)}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(subscription),
        signal: AbortSignal.timeout(10_000),
      },
    );
  } catch {
    console.error("Beehiiv subscription request failed");
    return json({ ok: false, message: NEWSLETTER_MESSAGES.upstream }, 502);
  }

  if (!upstream.ok) {
    console.error(`Beehiiv subscription request returned HTTP ${upstream.status}`);
    await discard(upstream);
    return json({ ok: false, message: NEWSLETTER_MESSAGES.upstream }, 502);
  }

  await discard(upstream);
  return json(SUCCESS);
}
