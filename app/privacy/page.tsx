import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PrivacyBody } from "@/components/legal-copy";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/site";

const description = `What ${SITE_NAME} collects in this version of the site. Placeholder until analytics or accounts exist.`;

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }]} />
      <h1 className="mt-4 text-4xl tracking-tight md:text-5xl">Privacy</h1>
      <div className="mt-6">
        <PrivacyBody />
      </div>
    </div>
  );
}
