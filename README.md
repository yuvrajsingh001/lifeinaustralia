# Quay

An index of official Australian pages for international students and new migrants. Quay does not calculate visa points or give advice. It files the government page you actually need, then gets out of the way.

The name is a placeholder. Change `SITE_NAME` in `lib/site.ts` and nowhere else.

Kept by Yuvraj in Brisbane.

## Run it

```bash
npm install
npm test
npm run lint
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

## Deploy to Vercel

1. Push this project to a Git repository.
2. In Vercel, import the repository. Framework preset: **Next.js**. No build command changes.
3. No environment variables are required.
4. Optional: set `NEXT_PUBLIC_SITE_URL` to your production origin, for example `https://quay.example`, so canonical URLs and Open Graph tags use that domain. If you leave it unset, Vercel’s own host is used.

`npm run build` is what Vercel runs.

## Add a link

Edit `content/links.ts`. Each entry needs:

| Field | What to put |
| --- | --- |
| `id` | Unique slug, used as a key |
| `title`, `summary`, `source` | What the card says |
| `url` | Real `https` URL. Do not invent one |
| `topic` | One of the topic slugs in `lib/types.ts` |
| `group` | Heading on the topic page |
| `category` | `official`, `product`, `telco`, or `financial` |
| `referral` | `true` for a commercial / affiliate link. Omit it for official pages |
| `checklistOrder` | Optional number. The arriving page lists these in order |

`referral: true` does two things: the card shows **Referral link**, and `ExternalLink` sets `rel="sponsored noopener noreferrer"`. Ordinary external links use `rel="noopener noreferrer"`. Both open in a new tab.

Do not put a raw `<a href="https://...">` in a page, component, or article. ESLint and `tests/anchors.test.ts` fail the build if you do. Use `ExternalLink`, or a normal markdown link inside an article (those are rendered through `ExternalLink`).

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
topic: arriving
tags:
  - brisbane
affiliateLinks:
  - label: Amazon Australia
    url: https://www.amazon.com.au/
    category: product
coverImage: /images/articles/first-fortnight.svg
coverAlt: "A timber quay and a small ferry on a river, with a dashed path along the bank."
coverCredit: "Original illustration for Quay"
draft: false
---
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | |
| `description` | yes | |
| `date` | yes | Quoted `YYYY-MM-DD` |
| `topic` | yes | A topic slug |
| `tags` | yes | List of strings. Include `sample` only for format examples |
| `affiliateLinks` | yes | List, possibly empty. Each item has `label`, `url`, and `category` of `product`, `telco`, or `financial` |
| `draft` | yes | `true` or `false`. Drafts are excluded from the site, the sitemap, and the build’s static paths |
| `coverImage` | no | A public path `/images/articles/<file>` whose file is in `public/images/articles/`, or an `https` URL on `images.unsplash.com` |
| `coverAlt` | with a cover | Required non-empty string when `coverImage` is set. Omit it otherwise |
| `coverCredit` | no | Attribution string. Allowed only when `coverImage` is set, and shown under the image |

Cover files use lowercase names: `svg`, `png`, `jpg`, `jpeg`, or `webp`. `/images/articles/../secret.svg` is rejected.

Write the body in Markdown. Links become `ExternalLink`. A financial affiliate in `affiliateLinks` is omitted from the page while the flag above is off.

`content/articles/draft-pipeline-fixture.mdx` is a draft on purpose. `content/articles/first-fortnight-brisbane.mdx` is the sample post and is labelled as one.

A pipeline can drop a new `.mdx` file into `content/articles` with that frontmatter. Invalid frontmatter fails `npm test` and `npm run build`.

## Tests

```bash
npm test
npm run lint
```

They cover the link component’s `rel`, the link index, hidden financial affiliates, the referral-code ban, draft articles, cover images, the Amazon sentence, and raw `<a>` tags.
