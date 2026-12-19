# SEO, AEO and GEO strategy

Status as of 2026-12-19 (Phase 7, reconciled in Phase 8). "Verified" means checked in code and, where noted, in the live HTML or a data source named in the row. Keyword numbers live in `docs/seo/keyword-map.md`; the measurement baseline lives in `docs/growth/measurement-baseline.md`.

## Summary

- The site is technically sound for its size (SSR, clean metadata, sitemap, robots, structured data that matches visible content). The problem is not technical: it is that there is **one commercial page**, so Google has almost nothing specific to rank, and DataForSEO detected **zero ranked US keywords** for operantscale.com at its 2026-12-19 snapshot (a third-party estimate, not Google data). Actual indexing and query performance are **unverified** until Search Console is connected.
- B2B search demand for "websites / booking / CRM / marketing for detailers" is **real but small** (third-party estimates of 10 to 110 US searches a month per phrase; less elsewhere; not guaranteed demand). Organic search is a slow-building channel that supports credibility and catches high-intent buyers; in the next 90 days most enquiries will still come from direct outreach and social (Instagram and Facebook already send most referred visits, see the measurement baseline).
- Strategy: build **four focused service pages** that answer what a detailing owner needs to know before contacting us, add genuine FAQs and one honest project page, then add a small number of guides where the data shows demand. No mass-produced pages.

## How to read the data in these docs

- **Search volumes** (DataForSEO, Google Ads averages) are third-party estimates rounded into buckets. They show order of magnitude, not guaranteed demand.
- **CPC** is an advertising bid indicator. A high CPC suggests advertisers value the click; it is not proof that the traffic converts into customers.
- **Competitor differentiation** in `docs/growth/competitor-research.md` is a positioning hypothesis based on public websites. It is not a claim that no one else offers the same thing.
- **Baseline**: no Google or Bing referrals were recorded in the available 30-day Vercel data, and DataForSEO detected zero ranked US keywords at its 2026-12-19 snapshot. Search Console has not confirmed anything yet; indexing and query performance stay unverified until it is connected.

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

## Current on-page targets and baseline (verified live 2026-12-19)

| Page              | Title                                                                          | Status      | Notes                                                                                        |
| ----------------- | ------------------------------------------------------------------------------ | ----------- | -------------------------------------------------------------------------------------------- |
| `/`               | Website Design, Booking Systems & Marketing for Auto Detailers \| OperantScale | 200         | One H1, 5 H2, 10 H3; Organization + WebSite JSON-LD; links to `/contact?topic=…` for 3 areas |
| `/contact`        | Contact OperantScale \| Let's Talk About Your Detailing Business               | 200         | Form with topic preselect; GA4 events after consent                                          |
| `/privacy-policy` | Privacy Policy \| OperantScale                                                 | 200         | Updated 2026-12-19                                                                           |
| `/terms`          | Terms of Use \| OperantScale                                                   | 200         |                                                                                              |
| unknown path      | -                                                                              | 404         | Real 404 status                                                                              |
| `www.` host       | -                                                                              | 308 to apex | Fixed in Phase 6                                                                             |

Search Console: **not connected in this environment**; indexing status, queries and impressions are unverified. No Google or Bing referrals were recorded in the available 30-day Vercel Web Analytics data (2026-11-19 to 2026-12-19). This does not prove zero impressions or zero indexed pages.

## Commercial architecture (Phase 7 plan; first two pages live 2026-12-19)

| URL                                             | Primary cluster                                                       | Purpose                                                                                                                                                         | Priority                                                                              |
| ----------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `/services/booking-and-follow-up-for-detailers` | B: booking software, detailing CRM, missed-call text back             | Positioning hypothesis (not an exclusive claim): how enquiries turn into booked, reminded, returning customers, using the owner's existing tools where possible | P1                                                                                    |
| `/services/website-design-for-detailers`        | A: detailing website design                                           | Websites built to turn Instagram/Google visitors into bookings                                                                                                  | P1                                                                                    |
| `/services/google-visibility-for-detailers`     | C: auto detailing SEO, Google Business Profile                        | Local visibility done honestly (no ranking promises)                                                                                                            | P2                                                                                    |
| `/services/marketing-for-detailers`             | D: detailing marketing, leads, Google/Meta ads, reviews, reactivation | Paid and retention marketing, tied to the booking flow                                                                                                          | P2                                                                                    |
| `/work/precision-toronto`                       | Evidence (brand + project)                                            | Factual project page                                                                                                                                            | On hold (owner, Phase 8): not created until facts and client permission are confirmed |

Full outlines: `docs/content/plan.md`. Rationale and the merge decisions: `docs/growth/90-day-roadmap.md`. Status: `/services/booking-and-follow-up-for-detailers` and `/services/website-design-for-detailers` are live (PRs #11, #12). The other three URLs are still proposals; each is built only after the owner approves its copy (`/work/precision-toronto` is on hold).

## Known gaps

| Gap                                                                                                          | Status                                                                                           | Priority                                       |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| Only one commercial page; no service pages for individual B2B topics                                         | Partly closed: booking and website pages live (#11, #12)                                         | High                                           |
| FAQ content from the earlier SEO pass (PR #2) removed in the revamp                                          | Closed: homepage FAQ live (#10)                                                                  | Medium                                         |
| No `Service`/`OfferCatalog` schema; `Organization` lacks `areaServed`, `knowsAbout`                          | Partly closed: `Service` on both service pages; `areaServed`/`knowsAbout` wait for owner wording | Medium-low                                     |
| Real client work (Precision Toronto) not shown on the site                                                   | Verified                                                                                         | Medium                                         |
| About H2 text appears twice to crawlers (screen-reader copy + animated copy)                                 | Closed (#10)                                                                                     | Low                                            |
| Hero H1 text extraction                                                                                      | Rechecked 2026-12-19: words now separated                                                        | Closed                                         |
| 404/error pages carry `index,follow` and default title                                                       | Closed (#10): `noindex,follow`, "Page not found" title                                           | Low                                            |
| Sitemap maintained by hand                                                                                   | Verified                                                                                         | Low (grows with pages)                         |
| `agency-operations-partner.vercel.app` serves the same site (canonicals point to apex)                       | Verified; removal pending owner (Phase 6)                                                        | Low                                            |
| Indexing status, queries, impressions, clicks                                                                | **Needs access** (Search Console)                                                                | Blocker for measurement                        |
| Keyword demand and competitor data                                                                           | Done 2026-12-19 via DataForSEO (keyword map)                                                     | Closed                                         |
| DataForSEO detected zero ranked US keywords for operantscale.com (snapshot 2026-12-19; third-party estimate) | Recorded 2026-12-19                                                                              | High (addressed by service pages, not tweaks)  |
| Conversion events only reach GA4 after consent; no server-side count of enquiries by topic                   | Verified in code                                                                                 | Medium (measurement; see measurement baseline) |

## Internal linking principles

- Homepage service areas link to their service page (once pages exist) and to `/contact?topic=…`.
- Each service page links to the contact page with its topic preselected, to related service pages, and to relevant guides.
- Guides link up to one service page that matches their intent.
- Use descriptive anchor text (for example "online booking for detailers"), not "click here".
- Keep every indexable page within two clicks of the homepage; add new pages to header/footer only when they are core.

## AEO and GEO strategy

Google's own guidance (AI optimization guide, updated 2026-12-02, https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): no special markup or files are needed for AI Overviews or AI Mode; pages must be indexed and snippet-eligible; Google Search ignores `llms.txt` (keeping it is harmless and may help other assistants); structured data must match visible text. Search Console also has a generative AI features setting that must allow inclusion: check it once Search Console is connected.

Goal: make OperantScale easy for search engines and AI assistants to understand, extract and cite accurately. No citation or ranking is guaranteed.

- **Clear entity:** same name, description and services everywhere (site, `llms.txt`, Organization schema, Instagram, any directory listings). `siteConfig` and `organizationDescription` in `seo.ts` are the canonical wording.
- **Answer-first content:** each service page opens with a direct one or two sentence answer to "what is this and who is it for", then detail.
- **Real questions:** FAQs written from genuine prospect questions, visible on the page, rendered in server HTML.
- **Evidence:** factual project descriptions (what was built, for whom, where) with no invented metrics.
- **Crawler access:** keep AI crawlers allowed in `robots.txt`; keep content server-rendered.
- **Keep `llms.txt` current** whenever pages or services change.

## Structured data considerations

- Keep `Organization` as the single entity (`@id` `https://operantscale.com/#organization`); reference it from other schema.
- Candidates once pages exist: `Service` per service page (provider = Organization, `areaServed` only as the owner confirms it), `BreadcrumbList` on every inner page. `FAQPage` markup is optional and only for visible FAQs: Google no longer shows FAQ rich results, so FAQs are written for readers and answer engines, not for a rich result.
- Do not use `LocalBusiness` with an address unless there is a real public business address. Do not add `Review` or `AggregateRating` without real, approved reviews.
- Validate any schema change with a structured-data validator before shipping.

## Measurement plan

1. Connect Google Search Console (domain property), submit the sitemap, confirm the generative AI features setting. Add Bing Webmaster Tools (it can import from Search Console).
2. Record a baseline (indexed pages, queries, impressions) in this doc once data exists.
3. Review monthly: new queries, pages gaining impressions, crawl errors. GA4 key events (`form_success`) count only visitors who accepted analytics cookies, so the enquiry count comes from the manual lead log (see `docs/growth/measurement-baseline.md`).
