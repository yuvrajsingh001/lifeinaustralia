export const TOPIC_SLUGS = [
  "visas",
  "arriving",
  "banking",
  "tax-super",
  "jobs",
  "housing",
  "health",
  "study",
  "transport",
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

export const LINK_CATEGORIES = ["official", "product", "telco", "financial"] as const;

export type LinkCategory = (typeof LINK_CATEGORIES)[number];

export const AFFILIATE_CATEGORIES = ["product", "telco", "financial"] as const;

export type AffiliateCategory = (typeof AFFILIATE_CATEGORIES)[number];

/** Topics where a general-advice warning is required. Money transfers live on banking. */
export const FINANCE_TOPIC_SLUGS = ["banking", "tax-super"] as const;

export type Topic = {
  slug: TopicSlug;
  title: string;
  navTitle: string;
  description: string;
  intro: readonly string[];
  finance: boolean;
};

export type TopicQuestion = {
  question: string;
  answer: string;
  /** Link group that follows this answer. "checklist" is the first-month list on Arriving. */
  group: string;
};

export type ResourceLink = {
  id: string;
  title: string;
  url: string;
  summary: string;
  source: string;
  topic: TopicSlug;
  group: string;
  category: LinkCategory;
  referral?: boolean;
  checklistOrder?: number;
};

export type AffiliateLink = {
  label: string;
  url: string;
  category: AffiliateCategory;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Optional later review date, YYYY-MM-DD. Omit it and the published date stands. */
  updated?: string;
  /**
   * Optional first day the article may appear, YYYY-MM-DD in Australia/Brisbane.
   * A future date stays hidden even when draft is false.
   */
  publishAt?: string;
  topic: TopicSlug;
  tags: string[];
  affiliateLinks: AffiliateLink[];
  draft: boolean;
  /** Public path `/images/articles/...` or `https://images.unsplash.com/...`. */
  coverImage?: string;
  /** Required when `coverImage` is set. */
  coverAlt?: string;
  /** Optional attribution, only when `coverImage` is set. */
  coverCredit?: string;
  body: string;
};
