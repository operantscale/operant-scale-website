# SEO, AEO and GEO strategy

Status as of 2026-12-18. "Verified" means checked in code and, where noted, in the live HTML. No search performance data is available yet (no Search Console access), so nothing here states traffic, rankings or demand.

## Audience and search intent

- **Who we want to reach:** owners and operators of auto detailing businesses (mobile detailers, studios, ceramic coating and paint correction specialists), internationally.
- **Intent we target:** commercial and informational B2B intent about running and growing a detailing business: websites, booking, CRM and lead follow-up, local SEO, marketing.
- **Intent we do not target:** consumers looking for a detailer ("car detailing near me", "ceramic coating price"). Ranking for these brings the wrong visitors. When a keyword is ambiguous, check the live SERP: if results are detailing shops, it is consumer intent.

## Positioning in search

Specialist, not generalist: "the digital partner for detailing businesses". Pages should be specific to detailing operations (packages, quotes, deposits, mobile scheduling, vehicle records, reminders, reviews) so they are clearly more relevant than generic agency pages. No pricing, no invented results.

## Technical SEO architecture (verified)

| Element                                 | Implementation                                                                                                                                             |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rendering                               | SSR via TanStack Start; headings and copy are in the initial HTML (live check)                                                                             |
| Titles, descriptions, canonicals, OG, X | `pageHead()` in `src/lib/seo.ts`, per route; root sets defaults that routes override                                                                       |
| Robots meta                             | `index,follow,max-image-preview:large` site-wide (root)                                                                                                    |
| Canonical host                          | `https://operantscale.com` (no trailing-slash variants beyond `/`)                                                                                         |
| Structured data                         | `Organization` (all pages, root), `WebSite` (home), `BreadcrumbList` (contact, privacy, terms)                                                             |
| robots.txt                              | Allows all; explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Google-Extended; links sitemap |
| sitemap.xml                             | Static file, 4 URLs, hand-edited `lastmod`                                                                                                                 |
| llms.txt                                | Business summary, services, Precision Toronto project, pages, contact                                                                                      |
| 404                                     | Real HTTP 404 with recovery links (live check)                                                                                                             |
| Redirects                               | 308s for legacy paths in `vite.config.ts`                                                                                                                  |
| Share image                             | `og-image.png` 1200x630, same for all pages                                                                                                                |
| Performance basics                      | Self-hosted fonts with preload, WebP logo with dimensions, no hero image                                                                                   |

## Current on-page targets

| Page              | Title                                                                          | Primary topic           |
| ----------------- | ------------------------------------------------------------------------------ | ----------------------- |
| `/`               | Website Design, Booking Systems & Marketing for Auto Detailers \| OperantScale | All three service areas |
| `/contact`        | Contact OperantScale \| Let's Talk About Your Detailing Business               | Enquiry                 |
| `/privacy-policy` | Privacy Policy \| OperantScale                                                 | Legal                   |
| `/terms`          | Terms of Use \| OperantScale                                                   | Legal                   |

## Known gaps

| Gap                                                                                    | Status                               | Priority                              |
| -------------------------------------------------------------------------------------- | ------------------------------------ | ------------------------------------- |
| Only one commercial page; no service pages for individual B2B topics                   | Verified                             | High                                  |
| `www.operantscale.com` not attached in Vercel, TLS fails                               | Verified                             | High (infrastructure, needs approval) |
| FAQ content from the earlier SEO pass (PR #2) removed in the revamp                    | Verified (live headings show no FAQ) | Medium                                |
| No `Service`/`OfferCatalog` schema; `Organization` lacks `areaServed`, `knowsAbout`    | Verified                             | Medium-low                            |
| Real client work (Precision Toronto) not shown on the site                             | Verified                             | Medium                                |
| About H2 text appears twice to crawlers (screen-reader copy + animated copy)           | Verified in live extraction          | Low                                   |
| Hero H1 extracts as "...bookyour..." (no space between block spans)                    | Verified in live extraction          | Low                                   |
| 404/error pages carry `index,follow` and default title                                 | Verified                             | Low                                   |
| Sitemap maintained by hand                                                             | Verified                             | Low (grows with pages)                |
| `agency-operations-partner.vercel.app` serves the same site (canonicals point to apex) | Verified                             | Low                                   |
| Indexing status, queries, impressions, clicks                                          | **Needs access** (Search Console)    | Blocker for measurement               |
| Keyword demand and competitor data                                                     | **Needs access** (keyword tool)      | Blocker for page selection            |

## Internal linking principles

- Homepage service areas link to their service page (once pages exist) and to `/contact?topic=…`.
- Each service page links to the contact page with its topic preselected, to related service pages, and to relevant guides.
- Guides link up to one service page that matches their intent.
- Use descriptive anchor text (for example "online booking for detailers"), not "click here".
- Keep every indexable page within two clicks of the homepage; add new pages to header/footer only when they are core.

## AEO and GEO strategy

Goal: make OperantScale easy for search engines and AI assistants to understand, extract and cite accurately. No citation or ranking is guaranteed.

- **Clear entity:** same name, description and services everywhere (site, `llms.txt`, Organization schema, Instagram, any directory listings). `siteConfig` and `organizationDescription` in `seo.ts` are the canonical wording.
- **Answer-first content:** each service page opens with a direct one or two sentence answer to "what is this and who is it for", then detail.
- **Real questions:** FAQs written from genuine prospect questions, visible on the page, rendered in server HTML.
- **Evidence:** factual project descriptions (what was built, for whom, where) with no invented metrics.
- **Crawler access:** keep AI crawlers allowed in `robots.txt`; keep content server-rendered.
- **Keep `llms.txt` current** whenever pages or services change.

## Structured data considerations

- Keep `Organization` as the single entity (`@id` `https://operantscale.com/#organization`); reference it from other schema.
- Candidates once pages exist: `Service` per service page (provider = Organization, `areaServed` worldwide or listed regions), `FAQPage` only for visible FAQs (Google limits FAQ rich results to some site types; treat as structure, not a rich-result promise), `BreadcrumbList` on every inner page.
- Do not use `LocalBusiness` with an address unless there is a real public business address. Do not add `Review` or `AggregateRating` without real, approved reviews.
- Validate any schema change with a structured-data validator before shipping.

## Measurement plan

1. Connect Google Search Console (domain property) and submit the sitemap. Optionally Bing Webmaster Tools.
2. Record a baseline (indexed pages, queries, impressions) in this doc once data exists.
3. Review monthly: new queries, pages gaining impressions, crawl errors. GA4 key events (`form_success`) measure enquiries.
