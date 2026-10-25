import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { formatAuDate, LAST_CHECKED, SITE_NAME } from "@/lib/site";

const description = `How ${SITE_NAME} checks official links, labels referral links, and updates the review date.`;

export const metadata: Metadata = pageMetadata({
  title: "Editorial policy",
  description,
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Editorial policy", path: "/editorial-policy" },
        ]}
      />
      <p className="mt-4 text-sm text-muted-foreground">
        Last reviewed <time dateTime={LAST_CHECKED}>{formatAuDate(LAST_CHECKED)}</time>
      </p>
      <h1 className="mt-2 text-4xl tracking-tight md:text-5xl">Editorial policy</h1>
      <div className="mt-6 space-y-4 text-base leading-relaxed">
        <p>
          {SITE_NAME} files official pages so you can read them yourself. A topic answer only restates what that
          topic’s introduction and the linked cards already say. It does not add a figure, a rate, or a rule that is
          not on those pages.
        </p>
        <p>
          Each card is checked by opening its URL and reading whether the title and summary still match that page. If
          this site and the official page disagree, follow the official page. That rule is also on the{" "}
          <Link href="/disclaimer" className="text-primary underline-offset-4 hover:underline">
            disclaimer
          </Link>
          .
        </p>
        <p>
          The review date is {formatAuDate(LAST_CHECKED)}. It is the day the index was last checked by hand, stored as{" "}
          <code>LAST_CHECKED</code> in <code>lib/site.ts</code>. Topic pages show it as Last reviewed. Cards show it as
          Checked. Change the date only after you open the official links again. Nothing on the site refreshes those
          pages automatically.
        </p>
        <p>
          A commercial link is labelled Referral link and uses <code>rel=&quot;sponsored nofollow noopener noreferrer&quot;</code>.
          Ordinary external links use <code>rel=&quot;noopener noreferrer&quot;</code>. How commissions work, including
          Amazon Associates, is on the{" "}
          <Link href="/disclosure" className="text-primary underline-offset-4 hover:underline">
            affiliate disclosure
          </Link>
          .
        </p>
        <p>
          Links in the financial category stay off the site while <code>SHOW_FINANCIAL_AFFILIATES</code> is false.
          Banking and tax pages carry a general advice warning. A topic page is not a list of shops: referral links
          have to stay in the minority of the links on that topic.
        </p>
        <p>
          There is no contact form on this version of the site. The{" "}
          <Link href="/contact" className="text-primary underline-offset-4 hover:underline">
            contact page
          </Link>{" "}
          is a placeholder. Corrections are made in <code>content/links.ts</code> and <code>content/topic-guides.ts</code>.
        </p>
      </div>
    </article>
  );
}
