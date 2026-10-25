import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { OWNER, SITE_NAME } from "@/lib/site";

const description = `${OWNER.name} keeps ${SITE_NAME} from ${OWNER.location}. He is an international migrant, and this page is the public byline.`;

export const metadata: Metadata = pageMetadata({
  title: `About ${OWNER.name}`,
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <h1 className="mt-4 text-4xl tracking-tight md:text-5xl">About {OWNER.name}</h1>
      <div className="mt-6 space-y-4 text-base leading-relaxed">
        {OWNER.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          {SITE_NAME} is an index of official Australian pages for international students and new migrants. It is kept
          from {OWNER.location}. It is not a migration agency, and it does not give personal advice. How links are
          checked is on the{" "}
          <Link href="/editorial-policy" className="text-primary underline-offset-4 hover:underline">
            editorial policy
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
