import Link from "next/link";
import { BrandLogo } from "@/components/logo";
import { topics } from "@/content/topics";
import { AMAZON_ASSOCIATE_DISCLOSURE } from "@/lib/site";

const pages = [
  ["About us", "/about"],
  ["The Life Letter", "/newsletter"],
  ["Useful finds", "/useful-finds"],
  ["Offers", "/offers"],
  ["Everyday life", "/everyday"],
  ["Guides", "/articles"],
  ["Resources", "/resources"],
  ["Tools", "/tools"],
  ["Contact", "/contact"],
  ["Editorial policy", "/editorial-policy"],
  ["Disclaimer", "/disclaimer"],
  ["Affiliate disclosure", "/disclosure"],
  ["Privacy", "/privacy"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer mt-16 border-t border-foreground bg-[#2144D8] text-[#FFFFFF]">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-[22px] py-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-8">
        <div>
          <Link href="/" aria-label="Life in Australia home"><BrandLogo inverse /></Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-70">Guides, resources and useful finds for international students and new arrivals. Make more of life in Australia.</p>
          <p className="mt-5 max-w-xs text-[11px] leading-relaxed opacity-60">{AMAZON_ASSOCIATE_DISCLOSURE}</p>
        </div>
        <nav aria-label="Footer topics">
          <p className="mb-4 text-[10px] tracking-widest uppercase opacity-50">The index</p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-[13px]">
            {topics.map((topic) => <li key={topic.slug}><Link href={`/topics/${topic.slug}`} className="hover:underline hover:underline-offset-4">{topic.navTitle}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="About Life in Australia">
          <p className="mb-4 text-[10px] tracking-widest uppercase opacity-50">Behind the pages</p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-[13px]">
            {pages.map(([title, href]) => <li key={href}><Link href={href} className="hover:underline hover:underline-offset-4">{title}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1136px] flex-wrap justify-between gap-2 border-t border-current/20 px-[22px] py-5 text-[10px] opacity-60 md:px-0">
        <p>Made and maintained in Brisbane, Australia.</p>
        <p>Official information. Independently organised.</p>
      </div>
    </footer>
  );
}
