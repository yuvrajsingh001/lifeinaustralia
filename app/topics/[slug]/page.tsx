import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ExternalLink } from "@/components/external-link";
import { FinanceWarning } from "@/components/finance-warning";
import { JsonLd } from "@/components/json-ld";
import { LinkCard } from "@/components/link-card";
import { topicIcons } from "@/components/topic-icon";
import { topicTones } from "@/components/topic-tone";
import { topics } from "@/content/topics";
import { getTopicGuide } from "@/content/topic-guides";
import { getChecklist, getLinksByTopic, getTopic } from "@/lib/links";
import { pageMetadata } from "@/lib/metadata";
import { formatAuDate, LAST_CHECKED, SITE_NAME } from "@/lib/site";
import { faqJsonLd } from "@/lib/structured-data";
import type { ResourceLink } from "@/lib/types";
import { TopicTools } from "@/components/tools-grid";

export const instant = false;

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return pageMetadata({
    title: topic.title,
    description: topic.description,
    path: `/topics/${topic.slug}`,
  });
}

function linksForQuestion(slug: string, group: string, ownLinks: readonly ResourceLink[], checklist: readonly ResourceLink[]) {
  if (group === "checklist") return checklist;
  return ownLinks.filter((link) => link.group === group && (slug !== "arriving" || link.checklistOrder == null));
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  const guide = topic ? getTopicGuide(topic.slug) : undefined;
  if (!topic || !guide) notFound();

  const ownLinks = getLinksByTopic(topic.slug);
  const checklist = topic.slug === "arriving" ? getChecklist() : [];
  const Icon = topicIcons[topic.slug];
  const tone = topicTones[topic.slug];
  const sections = guide.questions.map((question) => ({
    question,
    links: linksForQuestion(topic.slug, question.group, ownLinks, checklist),
  }));
  const sources = sections
    .flatMap((section) => section.links)
    .filter((link, index, all) => link.category === "official" && all.findIndex((item) => item.id === link.id) === index);

  return (
    <article className="topic-page content-page mx-auto max-w-5xl px-4 py-8 md:py-10">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: topic.navTitle, path: `/topics/${topic.slug}` }]} />
      <header className={`topic-hero mt-4 rounded-3xl p-6 md:p-8 ${tone.tile}`}>
        <div className="flex items-center gap-3">
          <span className={`flex size-12 items-center justify-center rounded-2xl ${tone.icon}`}>
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">
            Last reviewed <time dateTime={LAST_CHECKED}>{formatAuDate(LAST_CHECKED)}</time>
          </p>
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight tracking-tight md:text-5xl">{topic.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-90">{guide.directAnswer}</p>
      </header>
      <TopicTools topic={topic.slug} />

      {topic.finance ? (
        <div className="mt-8">
          <FinanceWarning />
        </div>
      ) : null}

      <div className="mt-10 space-y-10">
        {sections.map((section, index) => (
          <section key={section.question.question} aria-labelledby={`question-${index}`}>
            <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              {section.question.group === "checklist" ? "First month, in order" : section.question.group}
            </p>
            <h2 id={`question-${index}`} className="mt-1 text-3xl tracking-tight">
              {section.question.question}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed">{section.question.answer}</p>
            {section.question.group === "checklist" ? (
              <ol className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.id}>
                    <LinkCard link={link} />
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.id}>
                    <LinkCard link={link} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section className="mt-12" aria-labelledby="sources-title">
        <h2 id="sources-title" className="text-3xl tracking-tight">
          Sources
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          The answers above use these official pages. If a page and {SITE_NAME} disagree, follow the official page.
        </p>
        <ul className="mt-4 space-y-2">
          {sources.map((link) => (
            <li key={link.id} className="text-sm leading-relaxed">
              <ExternalLink href={link.url} className="text-primary underline-offset-4 hover:underline">
                {link.title}
              </ExternalLink>
              <span className="text-muted-foreground"> — {link.source}</span>
            </li>
          ))}
        </ul>
      </section>
      <JsonLd data={faqJsonLd(guide.questions)} />
    </article>
  );
}
