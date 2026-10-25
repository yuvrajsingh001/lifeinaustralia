import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DisclosureBody } from "@/components/legal-copy";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/site";

const description = `How ${SITE_NAME} labels commercial and referral links, including Amazon Associates.`;

export const metadata: Metadata = pageMetadata({
  title: "Affiliate disclosure",
  description,
  path: "/disclosure",
});

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Affiliate disclosure", path: "/disclosure" }]} />
      <h1 className="mt-4 text-4xl tracking-tight md:text-5xl">Affiliate disclosure</h1>
      <div className="mt-6">
        <DisclosureBody />
      </div>
    </div>
  );
}
