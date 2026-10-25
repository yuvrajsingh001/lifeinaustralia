import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DisclaimerBody } from "@/components/legal-copy";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/site";

const description = `${SITE_NAME} is general information, not migration, tax, financial, or legal advice.`;

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer" }]} />
      <h1 className="mt-4 text-4xl tracking-tight md:text-5xl">Disclaimer</h1>
      <div className="mt-6">
        <DisclaimerBody />
      </div>
    </div>
  );
}
