export type SearchEntry = {
  id: string;
  title: string;
  description: string;
  href: string;
  kind: "Topic" | "Guide" | "Resource" | "Tool";
  keywords: string;
  referral?: boolean;
};

function normalize(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, " ").trim();
}

// Domain-specific concepts keep natural-language searches local and predictable.
// Each group describes one intent rather than expanding entire broad topics.
const concepts = [
  ["tfn", "tax file number", "tax number"],
  ["abn", "australian business number", "business number"],
  ["housing", "accommodation", "renting", "rental", "somewhere to live", "place to live", "find a home"],
  ["jobs", "job", "employment", "find work", "get a job", "job hunting"],
  ["work hours", "working hours", "shift hours", "hours i can work", "how long can i work", "how many hours can i work"],
  ["pay", "wages", "wage", "salary", "earnings", "how much i earn"],
  ["super", "superannuation", "retirement savings", "pension"],
  ["banking", "bank account", "open an account"],
  ["money transfers", "money transfer", "send money", "transfer money", "remittance"],
  ["health", "healthcare", "medical care", "doctor", "see a doctor"],
  ["oshc", "overseas student health cover", "student health insurance"],
  ["transport", "public transport", "bus", "train", "getting around"],
  ["study", "studying", "education", "university", "uni"],
  ["arriving", "arrival", "first week", "new to australia", "just arrived", "moving to australia"],
  ["visa", "visas", "immigration", "migration"],
  ["bond", "rental deposit", "security deposit"],
  ["scam", "scams", "fraud", "fraudulent"],
].map((group) => group.map(normalize));

const stopWords = new Set("a an the i me my we our you your how what where when can could should do does to for of in on at is are am and please help need want get find apply with about australia australian".split(" "));
const aliases = concepts.flatMap((group) => group.map((phrase) => ({ phrase, group })))
  .sort((a, b) => b.phrase.length - a.phrase.length);

function contains(text: string, phrase: string) {
  return ` ${text} `.includes(` ${phrase} `);
}

function matchScore(text: string, phrase: string, weight: number) {
  if (contains(text, phrase)) return weight;
  // Match at a word boundary, allowing the last word to be unfinished.
  return ` ${text}`.includes(` ${phrase}`) ? weight * 0.75 : 0;
}

function queryIntents(query: string): string[][] {
  let remaining = ` ${normalize(query)} `;
  const intents: string[][] = [];
  for (const { phrase, group } of aliases) {
    if (!remaining.includes(` ${phrase} `)) continue;
    if (!intents.includes(group)) intents.push(group);
    remaining = remaining.replaceAll(` ${phrase} `, " ");
  }
  for (const term of remaining.trim().split(/\s+/)) {
    if (term && !stopWords.has(term)) intents.push([term]);
  }
  return intents;
}

export function searchEntries(entries: readonly SearchEntry[], query: string): SearchEntry[] {
  const normalizedQuery = normalize(query);
  const intents = queryIntents(query);
  if (!intents.length) return [];
  return entries.map((entry) => {
    const title = normalize(entry.title);
    const description = normalize(entry.description);
    const keywords = normalize(entry.keywords);
    const scores = intents.map((alternatives) => Math.max(...alternatives.map((term) =>
      Math.max(matchScore(title, term, 6), matchScore(description, term, 3), matchScore(keywords, term, 1)),
    )));
    const score = scores.every((value) => value > 0)
      ? scores.reduce((sum, value) => sum + value, 0) + (contains(title, normalizedQuery) ? 10 : 0)
      : 0;
    return { entry, score };
  }).filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .map(({ entry }) => entry);
}

