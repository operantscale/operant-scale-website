# Measurement baseline

Recorded **2026-12-19**, reconciled in Phase 8. Only data that was actually read is recorded here. Search Console has not been read, so indexing, impressions and queries are **unverified**: nothing here proves zero impressions or zero indexed pages.

## Data access

| Source                                | Status                            | Notes                                                                                                                            |
| ------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Vercel Web Analytics                  | **Read** via the Vercel connector | Hobby plan returns only the last 31 days                                                                                         |
| Vercel Speed Insights                 | Not read                          | No connector tool for Speed Insights; check in the Vercel dashboard                                                              |
| Google Search Console                 | **Not connected**                 | No connector; no browser session was available. Owner needs to share access or connect Chrome                                    |
| Google Analytics 4 (G-HLKG9LVVNN)     | **Not connected**                 | Same. GA4 loads only after the visitor accepts analytics (verified below), so its numbers cover consenting visitors only         |
| Bing Webmaster Tools                  | Not set up (unknown)              |                                                                                                                                  |
| DataForSEO (via Firecrawl Alexandria) | Read                              | Keyword volumes, SERPs, ranked keywords                                                                                          |
| Supabase `discovery_requests`         | Not read                          | Enquiry count by topic would be the most reliable conversion number; prod project not visible to the connected Supabase accounts |

## Vercel Web Analytics, 2026-11-19 to 2026-12-19 (production)

| Dimension | Values (visitors / pageviews)                                                                                                                                                          |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pages     | `/` 51 / 148 · `/contact` 9 / 15. No other pages recorded                                                                                                                              |
| Referrers | direct/none 27 / 114 · l.instagram.com 11 / 17 · Facebook (l., m., lm., www) 19 / 20 combined · vercel.com 2 / 12. **No Google or Bing referrals were recorded in this 30-day window** |
| Countries | PK 29 / 139 · US 17 / 17 · CA, DE, IE, PH, SE 1 each                                                                                                                                   |
| Devices   | desktop 24 / 110 · mobile 24 / 50                                                                                                                                                      |

Interpretation (inference, not measured): Pakistan traffic with many pageviews per visitor is most likely the owner and team; US visitors with one pageview each match social and outreach clicks. Real prospect traffic in the period is in the low tens of visitors. No organic search referrals were recorded; whether the site gets impressions in Google is unknown until Search Console is connected.

## GA4 consent (verified 2026-12-19, Phase 8)

- **GA4 does not load unconditionally.** Since PR #7 (`ed1f710`, current `main`), `enableGoogleAnalytics()` in `src/lib/analytics.ts` injects `gtag/js` only after the visitor accepts analytics in the `CookieConsent` banner (`src/components/site/cookie-consent.tsx`). Consent Mode defaults deny all four signals; only `analytics_storage` is granted on acceptance; Google signals and ad personalisation are off.
- **A real consent mechanism exists:** the choice is stored on the device in `localStorage` key `os_consent`; Reject or withdrawal sets `ga-disable-<id>`, sends a denied update and deletes `_ga` cookies. "Cookie settings" in the footer and privacy page reopens the panel.
- **Live check:** the production homepage HTML fetched 2026-12-19 contains no `googletagmanager` reference.
- Earlier notes from the first assessment (2026-12-18), before PR #7, described GA4 without a consent gate; they are out of date. `docs/architecture.md` and `docs/security.md` already describe the current behaviour.
- Vercel Web Analytics and Speed Insights stay on for every visitor (cookieless). Nothing in analytics or consent was changed in Phase 8.

## Event implementation (verified in code)

`trackEvent()` sends GA4 events only after analytics consent: `cta_click`, `contact_page_view`, `form_start`, `form_submit`, `form_success`, `email_click`, `linkedin_click`, `demo_interaction`. `form_success` carries only `form_name`, not the selected topic. No personal data is sent. Vercel custom events are not used (they need a paid Vercel plan).

Consequence: GA4 can show a conversion rate only for consenting visitors. The full enquiry count must come from the enquiry inbox or the Supabase table, logged by hand.

## Metrics to track from now

| Metric                                                                                                                                                                                                  | Source                                               | Cadence      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------ |
| Indexed pages, impressions, clicks, CTR, queries (branded vs non-branded), countries                                                                                                                    | Search Console                                       | Monthly      |
| Visitors by page, referrer, country                                                                                                                                                                     | Vercel Web Analytics (31-day window: export monthly) | Monthly      |
| Contact page visitors; form_start, form_success (consented sessions)                                                                                                                                    | GA4                                                  | Monthly      |
| Enquiries received, topic, country, business type, source (asked in the reply), qualified yes/no, call booked, won                                                                                      | Manual lead log (spreadsheet or CRM)                 | Each enquiry |
| Service interest (contact topic chosen) and landing page                                                                                                                                                | Manual lead log                                      | Each enquiry |
| Enquiry Flow Review pilot (approved 2026-12-19, first 10 qualified outreach prospects, not on the website): requests, completed reviews, follow-up conversations, resulting projects; reassess after 10 | Manual lead log                                      | Each review  |
| Outreach messages sent, replies, calls, by message angle                                                                                                                                                | Manual outreach log                                  | Weekly       |

Lead quality cannot be measured by analytics. It needs the manual lead log.

## Targets

No numeric targets are set until one full month of Search Console data exists. First milestone: Search Console connected, sitemap submitted, every commercial page indexed.
