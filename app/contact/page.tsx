import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/site";

const description = `How to reach ${SITE_NAME}. This version of the site has no contact form yet.`;

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <h1 className="mt-4 text-4xl tracking-tight md:text-5xl">Contact</h1>
      <div className="mt-6 space-y-4 text-base leading-relaxed">
        <p>
          There is no contact form, email address, or account on this version of {SITE_NAME}. This page is a
          placeholder so the address exists.
        </p>
        <p>
          When you add a way to write in, put it here and update the{" "}
          <Link href="/privacy" className="text-primary underline-offset-4 hover:underline">
            privacy
          </Link>{" "}
          note. Until then, a correction to a link is an edit in the content files, checked the way the{" "}
          <Link href="/editorial-policy" className="text-primary underline-offset-4 hover:underline">
            editorial policy
          </Link>{" "}
          describes.
        </p>
      </div>
    </article>
  );
}
