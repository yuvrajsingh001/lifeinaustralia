import Link from "next/link";
import { topics } from "@/content/topics";
import { AMAZON_ASSOCIATE_DISCLOSURE, OWNER, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="font-heading text-3xl italic tracking-tight">{SITE_NAME}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Official pages for international students and new migrants in Australia, kept by {OWNER.name} in{" "}
            {OWNER.location}. Not a migration agent, and not a calculator.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground">{AMAZON_ASSOCIATE_DISCLOSURE}</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Topics</h2>
          <ul className="mt-3 space-y-2">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link href={`/topics/${topic.slug}`} className="text-sm hover:text-primary">
                  {topic.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">The fine print</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/articles" className="hover:text-primary">
                Articles
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-primary">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link href="/disclosure" className="hover:text-primary">
                Affiliate disclosure
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-primary">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
