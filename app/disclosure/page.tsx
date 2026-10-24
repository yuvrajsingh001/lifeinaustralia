import type { Metadata } from "next";
import { DisclosureBody } from "@/components/legal-copy";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description: `How ${SITE_NAME} labels commercial and referral links, including Amazon Associates.`,
  alternates: { canonical: "/disclosure" },
  openGraph: {
    title: `Affiliate disclosure · ${SITE_NAME}`,
    description: `How ${SITE_NAME} labels commercial and referral links.`,
    url: "/disclosure",
    locale: "en_AU",
  },
};

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl tracking-tight md:text-5xl">Affiliate disclosure</h1>
      <div className="mt-6">
        <DisclosureBody />
      </div>
    </div>
  );
}
