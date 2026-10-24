import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinanceWarning } from "@/components/finance-warning";
import { LinkCard } from "@/components/link-card";
import { topicIcons } from "@/components/topic-icon";
import { topics } from "@/content/topics";
import { getChecklist, getLinksByTopic, getTopic, groupLinks } from "@/lib/links";
import { SITE_NAME } from "@/lib/site";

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
  const title = topic.title;
  const description = topic.description;
  return {
    title,
    description,
    alternates: { canonical: `/topics/${topic.slug}` },
    openGraph: {
      title: `${title} · ${SITE_NAME}`,
      description,
      url: `/topics/${topic.slug}`,
      locale: "en_AU",
      type: "website",
    },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const ownLinks = getLinksByTopic(topic.slug).filter((link) =>
    topic.slug === "arriving" ? link.checklistOrder == null : true,
  );
  const groups = groupLinks(ownLinks);
  const checklist = topic.slug === "arriving" ? getChecklist() : [];
  const Icon = topicIcons[topic.slug];

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">
          Index
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{topic.navTitle}</span>
      </p>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
          {ownLinks.length + checklist.length} official and curated links
        </p>
      </div>
      <h1 className="mt-4 text-4xl leading-tight tracking-tight md:text-5xl">{topic.title}</h1>
      <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-foreground/90">
        {topic.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {topic.finance ? (
        <div className="mt-8">
          <FinanceWarning />
        </div>
      ) : null}

      {checklist.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-3xl tracking-tight">First month, in order</h2>
          <ol className="mt-4 space-y-3">
            {checklist.map((link) => (
              <li key={link.id}>
                <LinkCard link={link} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.group}>
            <h2 className="text-3xl tracking-tight">{group.group}</h2>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.id}>
                  <LinkCard link={link} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
