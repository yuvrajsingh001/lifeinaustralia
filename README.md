# Life in Australia

Practical guides, official resources and useful finds for international students and new arrivals.

**[lifeinaustralia.com.au](https://lifeinaustralia.com.au)**

## Explore the site

- **[Study](https://lifeinaustralia.com.au/topics/study):** arrival, accommodation, campus life and a first-month budget.
- **[Work](https://lifeinaustralia.com.au/topics/jobs):** applications, first shifts, workplace rights and delivery work.
- **[Everyday life](https://lifeinaustralia.com.au/everyday):** renting, living costs, money transfers and exploring your new city.
- **[Resources](https://lifeinaustralia.com.au/resources):** a searchable official-source index. Search links use `/resources?q=...`.
- **[Visas](https://lifeinaustralia.com.au/topics/visas)** and the **[arrival checklist](https://lifeinaustralia.com.au/topics/arriving)** are in the header and mobile menu.
- **[Tools](https://lifeinaustralia.com.au/tools):** an hours planner and gross-pay estimator, plus links to Fair Work and VEVO. On-site results are arithmetic estimates, not entitlement or visa assessments.
- **[Offers](https://lifeinaustralia.com.au/offers):** unsponsored examples across accommodation, gig work, travel and transfers. Membership, exclusive benefits and coupon redemption are previews only.

## Current design

Electric blue, lemon, coral and lilac, with bold sans-serif type and readable mobile text. These screenshots show the current local implementation.

### Homepage

![Life in Australia homepage with Sydney Harbour and Study, Work and Everyday pathways.](docs/homepage-desktop.png)

### Study and practical guides

![Study reading list and unsponsored accommodation sidebar.](docs/topic-desktop.png)

### Article and sidebar placement

![Accommodation guide with an unsponsored sample sidebar.](docs/article-desktop.png)

### On a phone

![Life in Australia homepage on a phone.](docs/homepage-mobile.png)

## Information and commercial labels

Official links name their source and review date. Guides link back to primary sources. General information does not consider individual circumstances; read the [disclaimer](https://lifeinaustralia.com.au/disclaimer).

Sample brand placements are explicitly unsponsored. Real commercial links are labelled separately. Financial affiliate links remain disabled. The Life Letter is the email update for new arrivals. It appears on the homepage, at the end of each guide, and on its own page.

## Development

Next.js 16, React 19, TypeScript, Tailwind CSS and MDX. Start locally with `npm install` and `npm run dev`, then open `http://127.0.0.1:3847`. Run `npm test` and `npm run build` before release.

The public origin is `https://lifeinaustralia.com.au`. Metadata, structured data, share previews and the sitemap use the same URL helper; an old production `www` environment value is normalised to the apex domain.

- [Development and deployment](docs/DEVELOPMENT.md)
- [Brand guide](docs/brand-guide.md)
- [Audience content and offers research](docs/research/audience-content-and-offers.md)

Maintained by Yuvraj in Brisbane.
