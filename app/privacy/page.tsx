import type { Metadata } from "next";
import { PrivacyBody } from "@/components/legal-copy";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${SITE_NAME} collects in this version of the site. Placeholder until analytics or accounts exist.`,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy · ${SITE_NAME}`,
    description: `What ${SITE_NAME} collects in this version of the site.`,
    url: "/privacy",
    locale: "en_AU",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl tracking-tight md:text-5xl">Privacy</h1>
      <div className="mt-6">
        <PrivacyBody />
      </div>
    </div>
  );
}
