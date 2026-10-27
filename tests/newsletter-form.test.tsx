import type { ReactNode } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PrivacyBody } from "@/components/legal-copy";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { NEWSLETTER_MESSAGES } from "@/lib/newsletter";
import { resetNewsletterRateLimit } from "@/lib/newsletter-server";
import { PRIVACY_CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

vi.mock("next/link", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ href, children, ...props }: { href: string; children: ReactNode }) =>
      createElement("a", { href, ...props }, children),
  };
});

const PUBLICATION = "pub_00000000-0000-0000-0000-000000000000";
const CONSENT = `Get ${SITE_NAME}’s weekly guide for new arrivals. Unsubscribe anytime. See our privacy policy.`;

function clearNewsletterEnv() {
  delete process.env.BEEHIIV_API_KEY;
  delete process.env.BEEHIIV_PUBLICATION_ID;
  delete process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL;
}

function expectConsentBesideSubscribe() {
  const button = screen.getByRole("button", { name: "Subscribe" });
  const consent = button.previousElementSibling;
  expect(consent).toHaveTextContent(CONSENT);
  expect(consent?.querySelector("a")).toHaveAttribute("href", "/privacy");
  expect(consent?.querySelector("a")).toHaveTextContent("privacy policy");
}

afterEach(() => {
  clearNewsletterEnv();
  resetNewsletterRateLimit();
  vi.unstubAllGlobals();
});

describe("newsletter signup", () => {
  it("places the consent line immediately before the API submit button", () => {
    process.env.BEEHIIV_API_KEY = "test-key";
    process.env.BEEHIIV_PUBLICATION_ID = PUBLICATION;
    process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL = "https://example.com/should-not-win";
    render(<NewsletterSignup source="home" />);
    expectConsentBesideSubscribe();
    expect(screen.getByRole("status")).toBeInTheDocument();
    const honeypot = document.querySelector("input[name='company_website']");
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot?.closest("[aria-hidden='true']")).not.toBeNull();
    expect(screen.getByRole("option", { name: "Student" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "485 graduate" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Working holiday" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Other" })).toBeInTheDocument();
    expect(screen.queryByTitle("The Life Letter signup")).not.toBeInTheDocument();
  });

  it("keeps the same consent beside a hosted fallback button", () => {
    process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL = "https://example.com/subscribe";
    render(<NewsletterSignup source="article" />);
    const form = screen.getByRole("button", { name: "Subscribe" }).closest("form");
    expect(form).toHaveAttribute("method", "get");
    expect(form).toHaveAttribute("action", "https://example.com/subscribe");
    expectConsentBesideSubscribe();
    expect(screen.getByRole("heading", { name: "The Life Letter" })).toBeInTheDocument();
    expect(document.querySelector("input[name='company_website']")).toBeNull();
  });

  it("shows a Beehiiv embed with the consent line when that host is configured", () => {
    process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL = "https://embeds.beehiiv.com/abc";
    render(<NewsletterSignup source="newsletter" />);
    expect(screen.getByTitle("The Life Letter signup")).toHaveAttribute("src", "https://embeds.beehiiv.com/abc");
    expect(screen.getByRole("link", { name: "privacy policy" }).closest("p")).toHaveTextContent(CONSENT);
    expect(screen.getByRole("link", { name: "privacy policy" })).toHaveAttribute("href", "/privacy");
    expect(screen.queryByRole("button", { name: "Subscribe" })).not.toBeInTheDocument();
  });

  it("uses a subscribe-forms embed and ignores an http URL", () => {
    process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL = "http://embeds.beehiiv.com/abc";
    const { unmount } = render(<NewsletterSignup source="home" />);
    expect(screen.getByText(NEWSLETTER_MESSAGES.soon)).toBeInTheDocument();
    unmount();

    process.env.BEEHIIV_API_KEY = "test-key";
    process.env.BEEHIIV_PUBLICATION_ID = "not-a-publication";
    process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL = "https://subscribe-forms.beehiiv.com/form";
    render(<NewsletterSignup source="newsletter" />);
    expect(screen.getByTitle("The Life Letter signup")).toHaveAttribute("src", "https://subscribe-forms.beehiiv.com/form");
  });

  it("collects no email when nothing is configured", () => {
    clearNewsletterEnv();
    render(<NewsletterSignup source="home" />);
    expect(screen.getByText(NEWSLETTER_MESSAGES.soon)).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read the preview" })).toHaveAttribute("href", "/newsletter");
  });

  it("reports success, failure, and the loading state in the live region", async () => {
    process.env.BEEHIIV_API_KEY = "test-key";
    process.env.BEEHIIV_PUBLICATION_ID = PUBLICATION;
    let finish: (value: Response) => void = () => {};
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      if (input !== "/api/newsletter" || !init) throw new Error("missing request");
      return new Promise<Response>((resolve) => {
        finish = resolve;
      });
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<NewsletterSignup source="newsletter" />);
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.change(screen.getByLabelText(/Interest/), { target: { value: "working-holiday" } });
    fireEvent.submit(screen.getByRole("button", { name: "Subscribe" }).closest("form")!);
    expect(screen.getByRole("status")).toHaveTextContent(NEWSLETTER_MESSAGES.loading);
    expect(screen.getByRole("button", { name: "Subscribe" })).toBeDisabled();
    finish(new Response(JSON.stringify({ ok: true, message: NEWSLETTER_MESSAGES.success }), { status: 200 }));
    expect(await screen.findByRole("status")).toHaveTextContent(NEWSLETTER_MESSAGES.success);
    const init = fetchMock.mock.calls[0]?.[1];
    expect(JSON.parse(String(init?.body))).toMatchObject({
      email: "ada@example.com",
      interest: "working-holiday",
      source: "newsletter",
      company_website: "",
    });

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: "PLANTED_BEEHIIV_SECRET_ERROR" }), { status: 502 }),
    );
    fireEvent.submit(screen.getByRole("button", { name: "Subscribe" }).closest("form")!);
    expect(await screen.findByRole("status")).toHaveTextContent(NEWSLETTER_MESSAGES.upstream);
    expect(screen.getByRole("status")).not.toHaveTextContent("PLANTED_BEEHIIV_SECRET_ERROR");
  });
});

describe("privacy notice", () => {
  it("describes the signup, Beehiiv, and a contact placeholder without giving legal advice", () => {
    render(<PrivacyBody />);
    expect(screen.getByText(/general template text, not legal advice/i)).toBeInTheDocument();
    expect(screen.getByText(/email address/i)).toBeInTheDocument();
    expect(screen.getByText(/optional interest/i)).toBeInTheDocument();
    expect(screen.getByText(/basic analytics/i)).toBeInTheDocument();
    expect(screen.getByText(/send the guide you asked for/i)).toBeInTheDocument();
    expect(screen.getByText(/Beehiiv, a company in the United States, stores the subscription/i)).toBeInTheDocument();
    expect(screen.getByText(/unsubscribe/i)).toBeInTheDocument();
    expect(screen.getByText(/deletion of your details/i)).toBeInTheDocument();
    expect(screen.getByText(PRIVACY_CONTACT_EMAIL)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: PRIVACY_CONTACT_EMAIL })).not.toBeInTheDocument();
  });
});
