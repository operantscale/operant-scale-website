# Content plan

Inventory verified against the repository on 2026-12-18. Everything under "Proposed" is a plan, not live content, and needs owner approval before it is written or published.

## Content rules (summary)

Specific to detailing businesses, outcome-focused, plain and honest. No pricing, invented statistics, testimonials, client logos or results. No consumer-intent content. Full voice rules: `docs/brand.md`.

## Current inventory

| Page / section        | What it says                                                                                                                                                                                                                         | Source file                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| Home: Hero            | H1 "Make it easy to find, choose and book your detailing business." Lede on presence, booking and customer management; CTA "Discuss Your Business"; three capability chips; animated text-message booking demo (sample conversation) | `home/home-hero.tsx`                    |
| Home: About           | "More than a digital presence. A better way to run your detailing business." plus scroll-filled paragraphs                                                                                                                           | `home/home-about.tsx`                   |
| Home: The opportunity | "Great detailing gets attention. A better experience earns the booking." Three points: Be easier to discover; Turn interest into bookings; Build stronger customer relationships                                                     | `home/home-understanding.tsx`           |
| Home: What we do      | "The right digital systems for a stronger detailing business." The three solution areas with includes lists; each links to contact with its topic preselected                                                                        | `home/what-we-build.tsx`, `lib/site.ts` |
| Home: Process         | "A clear process, from first call to ongoing improvement." Understand, Plan, Build, Improve                                                                                                                                          | `home/home-process.tsx`                 |
| Home: Closing CTA     | "Ready to build a better digital experience for your detailing business?" / Let's Talk                                                                                                                                               | `primitives.tsx`                        |
| Contact               | "Let's talk about your detailing business." Form (name, email, business, website or Instagram, topics, details), "What happens next" (3 steps), email and Instagram links                                                            | `routes/contact.tsx`                    |
| Privacy Policy        | Who we are, data collected (incl. anti-spam), purposes, emails sent, processors (Vercel, Supabase, Resend, Google), cookies and analytics with consent controls, retention (no fixed period), requests, changes. Updated 2026-12-19  | `routes/privacy-policy.tsx`             |
| Terms of Use          | Site use, demonstrations, no guaranteed outcomes, engagements, contact                                                                                                                                                               | `routes/terms.tsx`                      |
| llms.txt              | Summary for AI assistants, including the Precision Toronto project                                                                                                                                                                   | `public/llms.txt`                       |

Notes:

- The privacy policy (2026-12-19) names every processor and the consent controls. It states no fixed retention period, no legal entity and no compliance claim; those wait on owner decisions and legal review (see `docs/security.md`, Privacy).
- There is no FAQ, service page, project page, guide or blog content today.

## Proposed service pages

One page per B2B topic, using the existing design system. Each needs: answer-first intro, who it is for, problems it solves, what is included, how it works, related services, FAQ, CTA to `/contact?topic=…`. Topics and keyword status: `docs/seo/keyword-map.md`.

| Page                                               | Contact topic              | Status                               |
| -------------------------------------------------- | -------------------------- | ------------------------------------ |
| Website design for auto detailers                  | Website & Online Presence  | Proposed, pending keyword validation |
| Online booking systems for detailers               | Booking Systems            | Proposed, pending keyword validation |
| CRM, lead follow-up and missed-call recovery       | Lead Recovery & Automation | Proposed, pending keyword validation |
| Local SEO and Google Business Profile              | SEO & Google Visibility    | Proposed, pending keyword validation |
| Marketing and advertising for detailing businesses | Marketing & Advertising    | Proposed, pending keyword validation |

## FAQ opportunities

Homepage FAQ to restore (removed in the revamp), plus page-specific FAQs. Answers must be factual and approved by the owner.

- Do you only work with detailing businesses? (Yes, per positioning.)
- Do you work with businesses outside the US? (International market.)
- How is pricing decided? (Depends on scope, discussed directly; no figures published.)
- Can you work with the booking or CRM tools I already use?
- I'm just starting my detailing business. Can you help?
- Who owns the website and data once it is built?
- How long does a typical project take? (Needs owner input.)
- What happens after launch? (Ties to the "Improve" step.)

## Guide and article opportunities

Informational topics for detailing operators, each linking to one service page. All pending validation.

- How to take online bookings for a mobile detailing business
- What a detailing website needs to turn visitors into enquiries
- Handling missed calls and slow replies without hiring staff
- Setting up and improving a Google Business Profile for a detailing business
- Collecting more reviews after each detail
- Bringing past detailing customers back (reactivation)

## Project and case-study opportunities

| Project                                  | Facts available                                                                                                                                                                               | Status                                                                                            |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Precision Toronto (precisiontoronto.com) | Website, online booking flow and admin dashboard for a mobile and drop-off detailing business in Ajax, Durham Region and the GTA, Canada (from `llms.txt`). No performance figures published. | Not on the site. Needs owner confirmation and client permission before publishing a project page. |

## Requirements and approval

- Every new page: owner approves the outline, then the copy, before publish.
- Claims must be verifiable; any number or result needs a source the owner provides.
- Add each published page to `public/sitemap.xml`, `public/llms.txt`, internal links and `docs/seo/keyword-map.md`.
