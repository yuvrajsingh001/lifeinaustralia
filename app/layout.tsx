import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { absoluteUrl, getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { siteGraph } from "@/lib/structured-data";
import { getSearchEntries } from "@/lib/search-index";
import "./globals.css";
import "./site-identity.css";
import "./newsletter-signup.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — study, work & everyday life`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Yuvraj" }],
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    title: `${SITE_NAME} — study, work & everyday life`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — study, work & everyday life`,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const searchEntries = await getSearchEntries();
  return (
    <html
      lang="en-AU"
      className="h-full"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col antialiased">
        <ThemeProvider>
          <Link href="#content" className="skip-link">
            Skip to content
          </Link>
          <SiteHeader searchEntries={searchEntries} />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <JsonLd data={siteGraph()} />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
