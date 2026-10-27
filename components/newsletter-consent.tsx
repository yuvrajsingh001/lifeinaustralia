import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

/** Sits immediately beside the submit control. The wording is the signup consent. */
export function NewsletterConsent() {
  return (
    <p className="signup-consent">
      Get {SITE_NAME}’s weekly guide for new arrivals. Unsubscribe anytime. See our{" "}
      <Link href="/privacy">privacy policy</Link>.
    </p>
  );
}
