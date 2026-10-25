import Link from "next/link";
import { topics } from "@/content/topics";
import { AMAZON_ASSOCIATE_DISCLOSURE, formatAuDate, LAST_CHECKED, OWNER, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-[oklch(0.24_0.025_168)] text-[oklch(0.95_0.01_95)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-heading text-4xl italic tracking-tight">{SITE_NAME}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[oklch(0.85_0.02_168)]">
            Official pages for international students and new migrants in Australia, kept by {OWNER.name} in{" "}
            {OWNER.location}. The index was last checked on {formatAuDate(LAST_CHECKED)}.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[oklch(0.95_0.01_95)]">{AMAZON_ASSOCIATE_DISCLOSURE}</p>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[oklch(0.78_0.03_168)] uppercase">Topics</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link href={`/topics/${topic.slug}`} className="text-sm hover:text-[oklch(0.86_0.06_168)]">
                  {topic.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[oklch(0.78_0.03_168)] uppercase">Read</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/articles" className="hover:text-[oklch(0.86_0.06_168)]">
                Guides
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[oklch(0.86_0.06_168)]">
                About
              </Link>
            </li>
            <li>
              <Link href="/editorial-policy" className="hover:text-[oklch(0.86_0.06_168)]">
                Editorial policy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[oklch(0.86_0.06_168)]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-[oklch(0.86_0.06_168)]">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link href="/disclosure" className="hover:text-[oklch(0.86_0.06_168)]">
                Affiliate disclosure
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-[oklch(0.86_0.06_168)]">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold tracking-[0.14em] text-[oklch(0.78_0.03_168)] uppercase">How to use it</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[oklch(0.85_0.02_168)]">
            <li>Open the official page.</li>
            <li>Referral links are labelled.</li>
            <li>Financial offers stay off.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[oklch(0.75_0.02_168)]">
          Illustrations on this site are original. Icons are from Lucide, used under the ISC licence.
        </p>
      </div>
    </footer>
  );
}
