import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/newsletter/route";
import { NEWSLETTER_MESSAGES } from "@/lib/newsletter";
import {
  allowNewsletterAttempt,
  NEWSLETTER_RATE_WINDOW_MS,
  resetNewsletterRateLimit,
} from "@/lib/newsletter-server";

const PUBLICATION = "pub_00000000-0000-0000-0000-000000000000";
const PLANTED = "PLANTED_BEEHIIV_SECRET_ERROR";

function request(body: unknown, ip = "203.0.113.10", extraHeaders?: Record<string, string>) {
  return new Request("http://localhost/api/newsletter", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip, ...extraHeaders },
    body: JSON.stringify(body),
  });
}

function signup(overrides: Record<string, unknown> = {}, ip?: string) {
  return request(
    {
      email: "ada@example.com",
      interest: "student",
      source: "home",
      company_website: "",
      ...overrides,
    },
    ip,
  );
}

beforeEach(() => {
  resetNewsletterRateLimit();
  process.env.BEEHIIV_API_KEY = "test-key";
  process.env.BEEHIIV_PUBLICATION_ID = PUBLICATION;
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify({ data: { id: "sub_1" } }), { status: 201 })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.BEEHIIV_API_KEY;
  delete process.env.BEEHIIV_PUBLICATION_ID;
  resetNewsletterRateLimit();
});

describe("POST /api/newsletter", () => {
  it("sends double opt-in on, the Interest field, and UTM fallbacks", async () => {
    const response = await POST(signup({ email: "  Ada@Example.com  ", source: "article" }));
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true, message: NEWSLETTER_MESSAGES.success });

    const fetchMock = vi.mocked(fetch);
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`https://api.beehiiv.com/v2/publications/${PUBLICATION}/subscriptions`);
    expect(init.headers).toMatchObject({
      Authorization: "Bearer test-key",
      "Content-Type": "application/json",
    });
    expect(JSON.parse(String(init.body))).toEqual({
      email: "Ada@Example.com",
      reactivate_existing: false,
      send_welcome_email: false,
      double_opt_override: "on",
      utm_source: "life-in-australia",
      utm_medium: "student",
      utm_campaign: "article",
      referring_site: "https://lifeinaustralia.com.au",
      custom_fields: [{ name: "Interest", value: "Student" }],
    });
  });

  it("stores a blank interest only as utm_medium unspecified", async () => {
    await POST(signup({ interest: "" }));
    const [, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    const payload = JSON.parse(String(init.body)) as { utm_medium: string; custom_fields?: unknown };
    expect(payload.utm_medium).toBe("unspecified");
    expect(payload.custom_fields).toBeUndefined();
    expect(payload).toMatchObject({ double_opt_override: "on" });
  });

  it("rejects an invalid email before calling Beehiiv", async () => {
    const response = await POST(signup({ email: "not-an-email" }));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ ok: false, message: NEWSLETTER_MESSAGES.invalidEmail });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects an unknown interest", async () => {
    const response = await POST(signup({ interest: "visa" }));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ ok: false, message: NEWSLETTER_MESSAGES.invalidInterest });
    expect(fetch).not.toHaveBeenCalled();
  });

  it("does not let invalid attempts use up the rate limit", async () => {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const response = await POST(signup({ email: "bad" }, "203.0.113.20"));
      expect(response.status).toBe(400);
    }
    const response = await POST(signup({}, "203.0.113.20"));
    expect(response.status).toBe(200);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("accepts a honeypot as a generic success and does not call Beehiiv or count it", async () => {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const response = await POST(signup({ company_website: "https://spam.example" }, "203.0.113.30"));
      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual({ ok: true, message: NEWSLETTER_MESSAGES.success });
    }
    expect(fetch).not.toHaveBeenCalled();
    const real = await POST(signup({}, "203.0.113.30"));
    expect(real.status).toBe(200);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("limits real attempts from one address", async () => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect((await POST(signup({}, "203.0.113.40"))).status).toBe(200);
    }
    const blocked = await POST(signup({}, "203.0.113.40"));
    expect(blocked.status).toBe(429);
    await expect(blocked.json()).resolves.toEqual({ ok: false, message: NEWSLETTER_MESSAGES.rateLimit });
    expect(fetch).toHaveBeenCalledTimes(5);

    const other = await POST(signup({}, "203.0.113.41"));
    expect(other.status).toBe(200);
  });

  it("uses the first forwarded address", async () => {
    const forwarded = "198.51.100.8, 10.0.0.4";
    for (let attempt = 0; attempt < 5; attempt += 1) {
      await POST(signup({ interest: "", source: "newsletter" }, forwarded));
    }
    expect((await POST(signup({}, "198.51.100.8"))).status).toBe(429);
    expect((await POST(signup({}, "10.0.0.4"))).status).toBe(200);
  });

  it("says subscriptions are closed when the API is not configured", async () => {
    delete process.env.BEEHIIV_API_KEY;
    const missingKey = await POST(signup());
    expect(missingKey.status).toBe(503);
    await expect(missingKey.json()).resolves.toEqual({ ok: false, message: NEWSLETTER_MESSAGES.closed });

    process.env.BEEHIIV_API_KEY = "test-key";
    process.env.BEEHIIV_PUBLICATION_ID = "pub_not-a-uuid";
    const badId = await POST(signup());
    expect(badId.status).toBe(503);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("hides a Beehiiv error body and the API key", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(JSON.stringify({ error: PLANTED, api_key: "test-key" }), {
          status: 400,
          headers: { "content-type": "application/json" },
        }),
      ),
    );
    const response = await POST(signup());
    const text = await response.text();
    expect(response.status).toBe(502);
    expect(text).toContain(NEWSLETTER_MESSAGES.upstream);
    expect(text).not.toContain(PLANTED);
    expect(text).not.toContain("test-key");
  });

  it("maps a provider failure to a generic message", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new Error("Bearer test-key timed out"))));
    const response = await POST(signup());
    const text = await response.text();
    expect(response.status).toBe(502);
    expect(text).not.toContain("test-key");
    expect(text).toContain(NEWSLETTER_MESSAGES.upstream);
  });
});

describe("newsletter rate window", () => {
  it("allows another attempt after the window", () => {
    const start = 1_700_000_000_000;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(allowNewsletterAttempt("203.0.113.50", start)).toBe(true);
    }
    expect(allowNewsletterAttempt("203.0.113.50", start + 1_000)).toBe(false);
    expect(allowNewsletterAttempt("203.0.113.50", start + NEWSLETTER_RATE_WINDOW_MS)).toBe(true);
  });
});
