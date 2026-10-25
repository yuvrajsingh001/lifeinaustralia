# NewToAus

An index of official Australian pages for international students and new migrants. NewToAus does not calculate visa points or give advice. It files the government page you actually need, then gets out of the way.

Kept by Yuvraj in Brisbane. The intended public origin is `https://newtoaus.com.au`. That domain is not registered yet. Until it is, `NEXT_PUBLIC_SITE_URL` can point at whatever host is actually serving the site. If the variable is unset, canonical URLs use `https://newtoaus.com.au`.

## Run it

```bash
npm install
npm test
npm run lint
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

Copy `.env.example` to `.env.local` when you need the IndexNow key. `.env.local` is gitignored.

## Deploy

1. Push this project to a Git repository.
2. Import it on Vercel. Framework preset: **Next.js**. No build command changes.
3. Set `NEXT_PUBLIC_SITE_URL` to the origin that is actually live, for example `https://newtoaus.com.au` once the domain resolves. Canonical URLs, the sitemap, and Open Graph tags use that origin. `metadataBase` is set from the same value.
4. Set `INDEXNOW_KEY` before the deploy that should serve `/indexnow.txt`. The key is 8 to 128 letters, numbers, or dashes. Leave it unset and that URL 404s.

`npm run build` is what Vercel runs.

Topic pages and published articles are statically generated. A slug that is not in the build, including a draft article, is a 404.

## Search Console and Bing

The domain has to resolve before either tool can verify it.

**Google Search Console**

1. Open [Google Search Console](https://search.google.com/search-console) and add a property.
2. A Domain property needs a DNS TXT record at the registrar. A URL-prefix property for `https://newtoaus.com.au` can be verified with an HTML file in `public/`, or a meta tag in `app/layout.tsx`. Use the token Google gives you. Do not invent one.
3. After it verifies, submit the sitemap: `https://newtoaus.com.au/sitemap.xml`.
4. Use URL inspection on a topic page, for example `/topics/visas`, and confirm the fetched HTML contains the H1, the opening answer, and the official links.

**Bing Webmaster Tools**

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and add the same site.
2. You can import a verified Google Search Console property, or verify with the XML file or meta tag Bing shows you.
3. Submit the same sitemap.
4. IndexNow tells Bing (and other IndexNow engines) about changed URLs. Generate a key from [Bing’s IndexNow setup](https://www.bing.com/indexnow/getstarted), put it in `INDEXNOW_KEY` on the host, and redeploy. Check that `https://newtoaus.com.au/indexnow.txt` returns only that key.
5. From a checkout that has the key in the environment, submit every public URL once with `npm run indexnow -- --all`. Later, `npm run indexnow` submits URLs for files changed since the previous commit. If nothing public changed, it exits 0 without calling the API. Draft articles are not submitted.

`/llms.txt` lists the topic pages for tools that look for that file. It is allowed in `robots.txt` and sent with `X-Robots-Tag: noindex`, so it is not a search result.

## Add a link

Edit `content/links.ts`. Each entry needs:

| Field | What to put |
| --- | --- |
| `id` | Unique slug, used as a key |
| `title`, `summary`, `source` | What the card says |
| `url` | Real `https` URL. Do not invent one |
| `topic` | One of the topic slugs in `lib/types.ts` |
| `group` | Heading group on the topic page. Add a matching question in `content/topic-guides.ts` |
| `category` | `official`, `product`, `telco`, or `financial` |
| `referral` | `true` for a commercial / affiliate link. Omit it for official pages |
| `checklistOrder` | Optional number. The arriving page lists these in order |

`referral: true` does two things: the card shows **Referral link**, and `ExternalLink` sets `rel="sponsored nofollow noopener noreferrer"`. Ordinary external links use `rel="noopener noreferrer"`. Both open in a new tab.

Do not put a raw `<a href="https://...">` in a page, component, or article. ESLint and `tests/anchors.test.ts` fail the build if you do. Use `ExternalLink`, or a normal markdown link inside an article (those are rendered through `ExternalLink`).

Topic pages lead with a two or three sentence answer, then a question heading for each group. The answer under a question is one or two sentences and may only restate the topic introduction and the card summaries. `npm test` checks that every group has one question, and that referral links stay in the minority on every topic.

When you re-check the official pages, update `LAST_CHECKED` in `lib/site.ts`. That date is the “Last reviewed” line. Do not change it without opening the links.

## Categories, and financial affiliates

- `official` — government and public bodies. Cannot also be `referral`.
- `product` — a shop or marketplace, such as Amazon.
- `telco` — a phone or internet offer, when you add one.
- `financial` — a bank, money-transfer, insurance, or super product.

Affiliate links in the `financial` category are **hidden** while `SHOW_FINANCIAL_AFFILIATES` in `lib/site.ts` is `false`. That is the default. ASIC can treat paid promotion of a financial product as something that needs a licence, and this site does not hold one. The Wise entry is in the data so the switch can be tested. It is not rendered.

Turning the flag on is a deliberate decision. Do it only after you have advice on whether you need a licence. The tests currently expect the flag to stay off.

Banking, money transfers, and tax and super pages show a general advice warning. Money transfers are part of the banking topic, not a separate calculator.

## Referral codes

Do **not** commit personal referral codes for Uber, Uber Eats, DoorDash, or banks. `lib/referral-policy.ts` rejects those hosts when the URL contains an invite path or a referral-style query parameter. `npm test` and the page render both run that check.

This version does not link those brands at all. A plain public URL with no code would pass the checker; a code will not.

Amazon is different. The current URL is `https://www.amazon.com.au/` with no Associate ID. When you have one, put it on that URL (the `tag` parameter is allowed). Keep this sentence, unchanged, in the footer and on the affiliate disclosure page:

> As an Amazon Associate I earn from qualifying purchases

It lives in `AMAZON_ASSOCIATE_DISCLOSURE` in `lib/site.ts`. Do not paraphrase it.

## Add an article

Create `content/articles/your-slug.mdx`. The filename is the URL slug. Frontmatter:

```yaml
---
title: "A specific title"
description: "One or two sentences for the index and for search engines."
date: "2026-10-24"
updated: "2026-10-25"
topic: arriving
tags:
  - brisbane
affiliateLinks:
  - label: Amazon Australia
    url: https://www.amazon.com.au/
    category: product
coverImage: /images/articles/first-fortnight.svg
coverAlt: "A timber pier and a small ferry on a river, with a dashed path along the bank."
coverCredit: "Original illustration for NewToAus"
draft: false
---
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Shown as the H1 and as the article headline in JSON-LD |
| `description` | yes | |
| `date` | yes | Quoted `YYYY-MM-DD`. The published date |
| `updated` | no | Quoted `YYYY-MM-DD`, on or after `date`. Omit it and the published date stands. A blank value is rejected |
| `topic` | yes | A topic slug |
| `tags` | yes | List of strings. Include `sample` only for format examples |
| `affiliateLinks` | yes | List, possibly empty. Each item has `label`, `url`, and `category` of `product`, `telco`, or `financial` |
| `draft` | yes | `true` or `false`. Drafts are excluded from the site, the sitemap, IndexNow, and the build’s static paths |
| `coverImage` | no | A public path `/images/articles/<file>` whose file is in `public/images/articles/`, or an `https` URL on `images.unsplash.com` |
| `coverAlt` | with a cover | Required non-empty string when `coverImage` is set. Omit it otherwise |
| `coverCredit` | no | Attribution string. Allowed only when `coverImage` is set, and shown under the image |

The byline links to `/about`. Edit Yuvraj’s short bio in `OWNER.bio` inside `lib/site.ts`.

Cover files use lowercase names: `svg`, `png`, `jpg`, `jpeg`, or `webp`. `/images/articles/../secret.svg` is rejected.

Write the body in Markdown. Links become `ExternalLink`. A financial affiliate in `affiliateLinks` is omitted from the page while the flag above is off. The sitemap `lastModified` for an article is `updated`, or `date` when `updated` is omitted.

`content/articles/draft-pipeline-fixture.mdx` is a draft on purpose, and so is `content/articles/your-first-week-in-australia-7-things-to-sort-out.mdx`. `content/articles/first-fortnight-brisbane.mdx` is the sample post and is labelled as one.

A pipeline can drop a new `.mdx` file into `content/articles` with that frontmatter. Invalid frontmatter fails `npm test` and `npm run build`. Older files that do not set `updated` still parse.

## Tests

```bash
npm test
npm run lint
```

They cover the link component’s `rel`, the link index, hidden financial affiliates, the referral-code ban, draft articles, cover images, the optional `updated` date, the Amazon sentence, raw `<a>` tags, `robots.txt`, the sitemap, and JSON-LD.
