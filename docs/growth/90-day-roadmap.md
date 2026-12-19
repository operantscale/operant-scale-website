# 90-day organic growth roadmap

Start: **2026-12-19**. Based on `docs/seo/keyword-map.md`, `docs/growth/competitor-research.md` and `docs/growth/measurement-baseline.md`. Every website change goes through its own PR with type check, lint, build and a Vercel preview check. New commercial copy, positioning changes and client proof need owner approval before merge.

## What the data changes about the plan

- B2B search demand is small (10 to 110 US searches a month per commercial phrase). Search will not fill the pipeline in 90 days. The website's first job is to **convert the people outreach and Instagram already send** (they are the only real traffic today), and its second job is to start ranking for the low-volume, high-intent phrases.
- So the roadmap pairs SEO work with conversion work and a manual lead log, and judges success by qualified enquiries, not traffic.

## Days 1 to 15: foundation (owner actions in bold)

| Task                                                                                                        | Owner                              | Depends on     | Done when                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------- | ---------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Give access to Search Console and GA4** (add a Google account, or connect Chrome so Claude can read them) | Owner                              | -              | Property verified, data readable                                                                                                                           |
| Submit sitemap; check coverage, manual actions, security issues, generative AI features setting             | Claude                             | Access         | Recorded in measurement baseline                                                                                                                           |
| Set up Bing Webmaster Tools (import from Search Console)                                                    | Owner + Claude                     | Search Console | Verified                                                                                                                                                   |
| Start a manual lead and outreach log (topic, country, segment, source, qualified, outcome)                  | Owner (Claude can draft the sheet) | -              | Log in use                                                                                                                                                 |
| Approve the four-page architecture and page outlines                                                        | Owner                              | This report    | Done 2026-12-19 (URL plan and pages 1–2 approved; see `docs/decisions.md`)                                                                                 |
| Decide on Precision Toronto                                                                                 | Owner                              | -              | Decided 2026-12-19: on hold, no page for now                                                                                                               |
| Answer the FAQ inputs                                                                                       | Owner                              | -              | Partly done 2026-12-19 (policies in `docs/decisions.md`); still open: timelines, tools with hands-on experience, CMS approach (see `docs/content/plan.md`) |

## Days 16 to 30: commercial architecture and quick wins

| PR                                     | Contents                                                                                                                                                                                                                                                                                                                                                       | Approval needed                   |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| PR A: homepage FAQ and small SEO fixes | Visible FAQ (owner-approved answers); fix duplicated About H2 text for crawlers; `noindex` and proper title on 404; add the visible label "Your customer searches" to the Opportunity demo (Option A); rename the hero sample business to "Your Detailing Studio". `areaServed`/`knowsAbout` on Organization are left out until the owner confirms the wording | Done: #10, live 2026-12-19        |
| PR B: booking and follow-up page       | `/services/booking-and-follow-up-for-detailers`, `Service` + `BreadcrumbList`, sitemap, llms.txt, `SitePath` type                                                                                                                                                                                                                                              | Done: #11, live 2026-12-19        |
| PR C: website design page              | `/services/website-design-for-detailers`, same pattern; a Services entry in the navigation; homepage service links to both pages                                                                                                                                                                                                                               | Done: #12, live 2026-12-19        |
| PR D: contact page qualification       | Optional "business type" (mobile / studio / coating-PPF / starting out) and "country" fields; add the selected topic to the `form_success` event (no personal data). Touches analytics, so confirm it stays inside the existing consent flow                                                                                                                   | Owner approval (analytics change) |

Phase 8 order (owner-approved 2026-12-19): docs PR, then PR A, PR B, PR C, then a compact mobile cookie banner PR (layout only, consent, privacy and analytics unchanged). **Status: all done.** Owner merged #9 (docs), #10 (PR A), #11 (PR B), #12 (PR C) and #13 (cookie banner) on 2026-12-19; `main` `b66f343` was promoted to production with owner approval and verified live (see `docs/technical-baseline.md`). Not started: PR D (contact qualification), PR E (Precision Toronto), PR F, PR G, PR H (homepage repositioning). Page copy and decisions: https://claude.ai/artifact/1JPtRmsNFL2mu3oeiU42jQ.

## Days 31 to 60: content and implementation

| PR                                   | Contents                                                                                                                                                                          | Approval needed      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| PR E: Precision Toronto project page | On hold (owner decision, Phase 8). Only with confirmed facts and client permission; no metrics                                                                                    | Owner + client       |
| PR F: Google visibility page         | `/services/google-visibility-for-detailers`                                                                                                                                       | Copy approval        |
| PR G: marketing page                 | `/services/marketing-for-detailers` (ads, reviews, reactivation, seasonality)                                                                                                     | Copy approval        |
| PR H: homepage messaging             | Hero sub-line and "opportunity" section reworded around lost enquiries and booking friction; not started (owner, Phase 8); service links and the Services nav entry moved to PR C | Positioning approval |
| Guide 1                              | "Choosing and setting up booking software for a detailing business" (brand-term demand)                                                                                           | Copy approval        |
| Validate                             | Rich Results Test / Schema validator on each new page; URL Inspection in Search Console; request indexing                                                                         | -                    |

## Days 61 to 90: measure and iterate

| Task                                                              | Measure                                                               |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| Search Console review of the new pages                            | Indexed? Impressions? Which queries?                                  |
| Title and description tests on pages with impressions but low CTR | CTR change over 4 weeks                                               |
| Conversion review                                                 | Contact visits, form starts, enquiries by topic and source (lead log) |
| Outreach message review                                           | Reply rate by angle (website vs missed enquiries vs booking)          |
| Guide 2 only if Search Console shows related queries              | Impressions on guide topic                                            |
| Re-check competitor SERPs for the four primary phrases            | Position changes, new entrants                                        |

## Success criteria at day 90 (no numeric traffic targets until a baseline exists)

- Search Console and Bing connected; all commercial pages indexed.
- Four service pages live (or two if the owner prefers to stage), each with a visible FAQ and correct schema.
- Every enquiry logged with topic, source and segment.
- First non-branded impressions recorded for the primary phrases.
- A decision on which offer angle converts best in outreach, based on the log.

## Responsible workflow

Claude: research, drafts, implementation PRs, checks, documentation. Owner: approvals, business facts, client permissions, account access, sending outreach. Nothing is merged or deployed without owner approval and green CI.
