import type { Metadata } from "next";
import { DisclaimerBody } from "@/components/legal-copy";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `${SITE_NAME} is general information, not migration, tax, financial, or legal advice.`,
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    title: `Disclaimer · ${SITE_NAME}`,
    description: `${SITE_NAME} is general information, not migration, tax, financial, or legal advice.`,
    url: "/disclaimer",
    locale: "en_AU",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl tracking-tight md:text-5xl">Disclaimer</h1>
      <div className="mt-6">
        <DisclaimerBody />
      </div>
    </div>
  );
}
