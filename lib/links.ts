import { links } from "@/content/links";
import { getTopicGuide, sentenceCount, topicGuides } from "@/content/topic-guides";
import { topics } from "@/content/topics";
import { assertNoPersonalReferralCodes } from "@/lib/referral-policy";
import { FINANCE_TOPIC_SLUGS, LINK_CATEGORIES, TOPIC_SLUGS, type ResourceLink, type TopicSlug } from "@/lib/types";
import { canonicalUrl } from "@/lib/urls";
import { isAffiliateVisible, isLinkVisible, type VisibilityOptions } from "@/lib/visibility";

export function validateLinkData(items: readonly ResourceLink[] = links): void {
  const ids = new Set<string>();
  const urls = new Set<string>();

  for (const link of items) {
    if (!link.id.trim() || ids.has(link.id)) {
      throw new Error(`Duplicate or empty link id: ${link.id}`);
    }
    ids.add(link.id);

    if (urls.has(link.url)) throw new Error(`Duplicate URL: ${link.url}`);
    urls.add(link.url);

    if (!link.url.startsWith("https://")) {
      throw new Error(`Link ${link.id} must use https`);
    }
    new URL(link.url);

    if (!TOPIC_SLUGS.includes(link.topic)) {
      throw new Error(`Link ${link.id} has unknown topic ${link.topic}`);
    }
    if (!LINK_CATEGORIES.includes(link.category)) {
      throw new Error(`Link ${link.id} has unknown category ${link.category}`);
    }
    if (link.category === "official" && link.referral) {
      throw new Error(`Official link ${link.id} cannot be a referral`);
    }
    if (!link.title.trim() || !link.summary.trim() || !link.source.trim() || !link.group.trim()) {
      throw new Error(`Link ${link.id} is missing title, summary, source, or group`);
    }
  }

  assertNoPersonalReferralCodes(items.map((link) => link.url));

  for (const slug of TOPIC_SLUGS) {
    const topic = topics.find((item) => item.slug === slug);
    if (!topic) throw new Error(`Missing topic ${slug}`);
    const expectsFinance = (FINANCE_TOPIC_SLUGS as readonly string[]).includes(slug);
    if (topic.finance !== expectsFinance) {
      throw new Error(`Topic ${slug} finance flag should be ${expectsFinance}`);
    }
    if (topic.intro.length === 0) throw new Error(`Topic ${slug} needs an intro`);
    const visible = items.filter((link) => link.topic === slug && isLinkVisible(link));
    if (visible.length < 4) {
      throw new Error(`Topic ${slug} needs at least 4 visible links`);
    }
    const referrals = visible.filter((link) => link.referral);
    if (referrals.length * 2 >= visible.length) {
      throw new Error(`Topic ${slug} is mostly referral links`);
    }
  }

  validateTopicGuides();
}

function shownGroups(slug: TopicSlug): Set<string> {
  const visible = links.filter((link) => link.topic === slug && isLinkVisible(link));
  if (slug === "arriving") {
    const groups = new Set(
      visible.filter((link) => link.checklistOrder == null).map((link) => link.group),
    );
    groups.add("checklist");
    return groups;
  }
  return new Set(visible.map((link) => link.group));
}

export function validateTopicGuides(): void {
  if (topicGuides.length !== TOPIC_SLUGS.length) {
    throw new Error("Every topic needs one guide");
  }
  for (const slug of TOPIC_SLUGS) {
    const guide = getTopicGuide(slug);
    if (!guide) throw new Error(`Missing guide for ${slug}`);
    const direct = sentenceCount(guide.directAnswer);
    if (direct < 2 || direct > 3) {
      throw new Error(`${slug} direct answer has ${direct} sentences; expected 2 or 3`);
    }
    const groups = shownGroups(slug);
    if (guide.questions.length !== groups.size) {
      throw new Error(`${slug} questions do not match its groups`);
    }
    for (const group of groups) {
      const matches = guide.questions.filter((question) => question.group === group);
      if (matches.length !== 1) throw new Error(`${slug} needs one question for ${group}`);
      const question = matches[0];
      if (!question.question.trim().endsWith("?")) {
        throw new Error(`${slug} question for ${group} must be a question`);
      }
      const answers = sentenceCount(question.answer);
      if (answers < 1 || answers > 2) {
        throw new Error(`${slug} answer for ${group} has ${answers} sentences; expected 1 or 2`);
      }
    }
  }
}

export function getVisibleLinks(options?: VisibilityOptions): ResourceLink[] {
  validateLinkData();
  return links.filter((link) => isLinkVisible(link, options));
}

export function getTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function getLinksByTopic(slug: TopicSlug, options?: VisibilityOptions): ResourceLink[] {
  return getVisibleLinks(options).filter((link) => link.topic === slug);
}

export function getChecklist(options?: VisibilityOptions): ResourceLink[] {
  return getVisibleLinks(options)
    .filter((link) => typeof link.checklistOrder === "number")
    .sort((a, b) => (a.checklistOrder ?? 0) - (b.checklistOrder ?? 0));
}

export function groupLinks(items: readonly ResourceLink[]): { group: string; links: ResourceLink[] }[] {
  const order: string[] = [];
  const map = new Map<string, ResourceLink[]>();
  for (const link of items) {
    const existing = map.get(link.group);
    if (existing) existing.push(link);
    else {
      map.set(link.group, [link]);
      order.push(link.group);
    }
  }
  return order.map((group) => ({ group, links: map.get(group) ?? [] }));
}

export function isHiddenFinancialHref(
  href: string,
  extra: readonly { url: string; category: ResourceLink["category"] }[] = [],
): boolean {
  if (isAffiliateVisible({ category: "financial" })) return false;
  let key: string;
  try {
    key = canonicalUrl(href);
  } catch {
    return false;
  }
  const hidden = [
    ...links.filter((link) => link.referral && link.category === "financial"),
    ...extra.filter((link) => link.category === "financial"),
  ];
  return hidden.some((link) => {
    try {
      return canonicalUrl(link.url) === key;
    } catch {
      return false;
    }
  });
}

export function isReferralHref(
  href: string,
  extra: readonly { url: string; category: ResourceLink["category"] }[] = [],
): boolean {
  let key: string;
  try {
    key = canonicalUrl(href);
  } catch {
    return false;
  }
  if (isHiddenFinancialHref(href, extra)) return false;
  const inIndex = links.some(
    (link) => link.referral && isLinkVisible(link) && canonicalUrl(link.url) === key,
  );
  if (inIndex) return true;
  return extra.some((link) => {
    try {
      return isAffiliateVisible(link) && canonicalUrl(link.url) === key;
    } catch {
      return false;
    }
  });
}
