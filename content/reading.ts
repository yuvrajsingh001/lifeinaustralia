import { publishedArticles, readArticlesSync } from "@/lib/articles";
import { publishingInstant } from "@/lib/publishing-instant";

export type ReadingSection = "study" | "work" | "everyday";
const leadGuides: Record<ReadingSection, readonly string[]> = {
  study: ["landing-in-australia-student-checklist", "finding-student-accommodation", "first-semester-campus-life"],
  work: ["first-job-application-australia", "before-your-first-shift", "delivery-work-before-signing-up"],
  everyday: ["finding-student-accommodation", "room-inspection-checklist", "first-month-living-budget", "low-cost-first-weekend", "sending-money-home-checklist"],
};
export const readingSections = {
  study: { title: "Student life, sorted.", intro: "From landing at the airport to finding your people on campus. Practical reading for the parts of student life outside the classroom.", topics: ["study", "arriving", "housing"] },
  work: { title: "Find your feet at work.", intro: "Build your application, prepare for your first shift and understand what comes with gig work. Start here before you start earning.", topics: ["jobs", "tax-super", "visas"] },
  everyday: { title: "Make yourself at home.", intro: "A room, a routine and a weekend to look forward to. Guides to the everyday side of living in Australia.", topics: ["housing", "banking", "health", "transport"] },
} as const;

export async function sectionArticles(section: ReadingSection) {
  const now = await publishingInstant();
  const rank = (slug: string) => { const index = leadGuides[section].indexOf(slug); return index === -1 ? 99 : index; };
  return publishedArticles(readArticlesSync(), now).filter(article => article.tags.includes(`section-${section}`)).sort((a,b) => rank(a.slug) - rank(b.slug));
}
