import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Breadcrumbs, ButtonLink, ClosingCta } from "@/components/site/primitives";
import { useRevealState } from "@/lib/use-reveal-state";
import { ORGANIZATION_ID, getBreadcrumbSchema, getCanonicalUrl, jsonLd, pageHead } from "@/lib/seo";

/*
 * Service page: booking, CRM and follow-up. Copy approved by the owner (Phase 8) and written
 * to the rules in docs/content/plan.md: OperantScale sets up third-party tools and owns no
 * platform; no tool names; features depend on the chosen platform; no timelines, reply
 * times, guarantees or results.
 */

const PATH = "/services/booking-and-follow-up-for-detailers";
const TITLE = "Booking & CRM Setup for Detailing Businesses | OperantScale";
const DESCRIPTION =
  "We set up booking, CRM and follow-up for detailing businesses, so calls, DMs and web enquiries have a clear route to a booking. Works with your tools.";
const H1 = "Booking, CRM and follow-up for detailing businesses";
const TOPIC = "Booking Systems";
const LOCATION = "service_booking";

const LOSSES = [
  {
    title: "A call during a job",
    body: "You're halfway through a paint correction and the phone rings. By the time you call back, they've booked someone else.",
  },
  {
    title: "A quote that goes quiet",
    body: "You send a ceramic coating price by DM. The customer means to reply, and doesn't. Nobody follows up.",
  },
  {
    title: "Details in five places",
    body: "Bookings in a calendar, vehicle notes in your phone, customer numbers in your messages. Finding last year's customer takes longer than it should.",
  },
  {
    title: "No reason to come back",
    body: "A customer had a great detail in spring and never hears from you again, even when your diary is empty in winter.",
  },
] as const;

const FLOW = [
  {
    title: "Found",
    body: "A customer finds you on Google, Instagram, through a referral or on your website.",
  },
  {
    title: "Contact",
    body: "They get in touch by phone, website form, Instagram or Facebook message, or text.",
  },
  {
    title: "Captured",
    body: "The enquiry lands in one place, with their name, contact details, vehicle and the service they asked about.",
  },
  {
    title: "Reply",
    body: "They get a reply that fits the request: an acknowledgement, a text back after a missed call, or a quote form for coating and correction work, depending on what your tools support.",
  },
  {
    title: "Booked",
    body: "The job is booked, straight into a time slot for fixed-price services, or after a quote and, where you take them, a deposit.",
  },
  {
    title: "Reminders",
    body: "Reminders and follow-ups go out: before the appointment, on quotes that went quiet, and with aftercare after the job.",
  },
  {
    title: "Return",
    body: "The relationship continues with review requests, maintenance reminders and messages to past customers before quieter months.",
  },
] as const;

const SETUP = [
  {
    title: "Online booking",
    body: "Bookable services and packages, time slots that allow for travel on mobile work, and deposits where your booking tool supports them.",
  },
  {
    title: "Quote requests",
    body: "Forms that collect the vehicle, its condition and photos before you price coatings, correction or PPF.",
  },
  {
    title: "Customer and vehicle records",
    body: "One record per customer with vehicles, past jobs and notes, in a CRM or booking tool that suits you.",
  },
  {
    title: "Missed-call text back",
    body: "A text to callers you couldn't answer, with a link to book or request a quote, where your phone setup supports it.",
  },
  {
    title: "Replies and follow-ups",
    body: "Confirmation messages, reminders before the appointment and follow-ups on open quotes.",
  },
  {
    title: "After the job",
    body: "Aftercare messages, review requests and maintenance reminders, for example a coating check-up.",
  },
  {
    title: "Reactivation",
    body: "Messages to past customers before your quieter months.",
  },
  {
    title: "Connections",
    body: "Your website, Instagram link, booking tool, calendar, email and text messages working together, as far as each platform allows.",
  },
] as const;

const AUDIENCE = [
  {
    who: "Mobile detailers",
    start: "Calls and texts while on the road; booking that allows for travel between jobs.",
  },
  {
    who: "Detailing studios",
    start: "Several bays or staff; one calendar and clear job details.",
  },
  {
    who: "Ceramic coating and PPF specialists",
    start:
      "Higher-value jobs that start with a quote; follow-up on quotes and long-term aftercare.",
  },
  {
    who: "Owners handling everything by hand",
    start: "Bookings in DMs and notes; a simple, reliable starting setup.",
  },
  {
    who: "Businesses already using booking or CRM software",
    start: "The tool is there but half set up, or the team doesn't use it consistently.",
  },
] as const;

const PROCESS = [
  {
    title: "Conversation",
    body: "We talk through how enquiries reach you today and where they get stuck.",
  },
  {
    title: "Your current setup",
    body: "We look at the tools, messages and booking steps you use now.",
  },
  {
    title: "Written scope",
    body: "You get a written scope: what we'll set up, which tools, and what we need from you.",
  },
  {
    title: "Agreement",
    body: "We agree the work before any paid work begins.",
  },
  {
    title: "Set-up and testing",
    body: "We configure the tools, messages and connections, and test them with real scenarios.",
  },
  {
    title: "Handover",
    body: "We walk you and your team through it and explain how it works. Ongoing support and changes are separate unless they are in the scope.",
  },
] as const;

const EXAMPLES = [
  {
    label: "Example: a mobile detailer",
    body: "A call comes in at 11:00 during a job. The caller gets a text with a link to book a maintenance wash. They choose Thursday at 2:00, a reminder goes out the day before, and a review request follows after the job.",
  },
  {
    label: "Example: a coating studio",
    body: "A customer asks about ceramic coating on Instagram and is sent a short quote form for the vehicle, paint condition and photos. The studio sends the quote. If there's no reply after a few days, a polite follow-up goes out. After the coating, an aftercare message is sent and a check-up reminder is set for later.",
  },
] as const;

const FAQS = [
  {
    question: "Do you build your own booking or CRM software?",
    answer:
      "No. We set up and connect existing tools that suit your business, and we design the messages and steps around them.",
  },
  {
    question: "I already use booking software. Can you still help?",
    answer:
      "Yes. Many businesses have a tool that isn't fully set up. We start with what you have and only suggest a change if it can't do what you need.",
  },
  {
    question: "Can it work for a mobile detailing business?",
    answer:
      "Yes. Booking can allow for travel time between jobs and the areas you cover, where your booking tool supports it, and replies can be handled while you're on the road.",
  },
  {
    question: "Can customers pay a deposit when they book?",
    answer:
      "Many booking tools support deposits. Whether we set them up depends on the tool you use, the payment options available where you operate and how you want to take payment.",
  },
  {
    question: "What happens to missed calls?",
    answer:
      "Where your phone setup and tools support it, a caller you couldn't answer gets a text with a link to book or request a quote. This needs a phone number that can send texts, and options vary by country and provider, so we check what works for your business first.",
  },
  {
    question: "Who owns the customer data?",
    answer:
      "You do. Booking, CRM, payment and messaging accounts are opened in your business's name wherever possible, and your customer data stays under your control.",
  },
] as const;

export const Route = createFileRoute("/services/booking-and-follow-up-for-detailers")({
  head: () => {
    const url = getCanonicalUrl(PATH);
    return {
      ...pageHead({ title: TITLE, description: DESCRIPTION, path: PATH }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: "Booking, CRM and follow-up setup for detailing businesses",
          serviceType: "Booking and CRM setup",
          description: DESCRIPTION,
          url,
          provider: { "@id": ORGANIZATION_ID },
          audience: { "@type": "BusinessAudience", audienceType: "Auto detailing businesses" },
        }),
        jsonLd(getBreadcrumbSchema([{ name: "Booking and follow-up", path: PATH }])),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      ],
    };
  },
  component: BookingPage,
});

const rise = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[4.5rem]">
        <Hero />
        <Losses />
        <Flow />
        <Setup />
        <Tools />
        <Audience />
        <Process />
        <Examples />
        <Faq />
        <ClosingCta
          title="Tell us how enquiries reach you today."
          body="Share how you take bookings now and what isn't working. We'll come back with honest next steps, even if that means keeping what you already have."
          cta="Talk about your booking setup"
          topic={TOPIC}
          location={`${LOCATION}_final`}
        />
      </main>
      <SiteFooter />
    </>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="page-title"
      className="page-container pt-10 pb-[var(--section-space)] sm:pt-14 lg:pt-20"
    >
      <div className="hero-rise">
        <Breadcrumbs current="Booking and follow-up" />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <p className="hero-rise eyebrow" style={rise(40)}>
            Booking &amp; follow-up
          </p>
          <h1
            id="page-title"
            className="hero-rise mt-5 max-w-[18ch] text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
            style={rise(80)}
          >
            {H1}
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="hero-rise lede" style={rise(160)}>
            Most enquiries arrive while you're working on a car. We set up the route from first
            message to booked job, and the follow-up after it, so fewer enquiries go unanswered and
            more customers come back. We work with booking and CRM tools that fit your business; we
            don't lock you into software of our own.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={rise(240)}>
            <ButtonLink
              to="/contact"
              topic={TOPIC}
              arrow
              track={{ name: "talk_booking_setup", location: `${LOCATION}_hero` }}
            >
              Talk about your booking setup
            </ButtonLink>
            <ButtonLink to={PATH} hash="how-it-works" variant="secondary">
              See how it works
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Eyebrow, H2 and optional intro, revealed together. Content is visible without JS. */
function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}) {
  const reveal = useRevealState<HTMLDivElement>();
  return (
    <div
      ref={reveal.ref}
      data-reveal={reveal.state}
      className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12"
    >
      <div className="lg:col-span-7">
        <p className="fade-item eyebrow" style={d(0)}>
          {eyebrow}
        </p>
        <h2
          id={id}
          className="fade-item mt-5 max-w-[22ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
          style={d(100)}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className="fade-item lede lg:col-span-5" style={d(200)}>
          {intro}
        </p>
      )}
    </div>
  );
}

function Section({
  labelledBy,
  id,
  children,
}: {
  labelledBy: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      {...(id ? { id } : {})}
      aria-labelledby={labelledBy}
      className="scroll-mt-20 border-t border-border"
    >
      <div className="page-container py-[var(--section-space)]">{children}</div>
    </section>
  );
}

function Losses() {
  return (
    <Section labelledBy="losses-title">
      <SectionHeader
        id="losses-title"
        eyebrow="The problem"
        title="Where enquiries get lost"
        intro="Most detailing businesses don't lose customers because of their work. They lose them between the first message and the booking."
      />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-[1rem] border border-border bg-border md:mt-16 md:grid-cols-2 lg:grid-cols-4">
        {LOSSES.map((item) => (
          <li key={item.title} className="bg-background p-6 sm:p-8">
            <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Flow() {
  return (
    <Section labelledBy="flow-title" id="how-it-works">
      <SectionHeader
        id="flow-title"
        eyebrow="How it works"
        title="How the booking and follow-up flow works"
        intro="Every detailing business is set up differently. This is the flow we design around, adjusted to how you work."
      />
      <ol className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
        {FLOW.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-border py-6 lg:block lg:py-8"
          >
            <span className="tech-label text-accent">{String(index + 1).padStart(2, "0")}</span>
            <div className="lg:mt-4">
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Setup() {
  return (
    <Section labelledBy="setup-title">
      <SectionHeader
        id="setup-title"
        eyebrow="Scope"
        title="What we set up"
        intro="Which of these we set up, and how much runs automatically, depends on your business and on what the platform you choose supports. We confirm that before it goes into the scope."
      />
      <dl className="mt-12 grid gap-x-12 md:mt-16 md:grid-cols-2">
        {SETUP.map((item) => (
          <div
            key={item.title}
            className="grid gap-2 border-t border-border py-6 sm:grid-cols-[12rem_1fr] sm:gap-6"
          >
            <dt className="font-semibold">{item.title}</dt>
            <dd className="leading-relaxed text-muted-foreground">{item.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Tools() {
  return (
    <Section labelledBy="tools-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Your tools, your accounts</p>
          <h2
            id="tools-title"
            className="mt-5 max-w-[16ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
          >
            Built around the tools you choose
          </h2>
        </div>
        <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-7 lg:pt-12">
          <p>
            We are not a software company and we don't sell a platform of our own. We set up and
            connect booking and CRM tools that suit your business, and design the messages and steps
            around them.
          </p>
          <p>
            If you already use one, we start there and fix what isn't working before suggesting
            anything new. What can be connected or automated depends on what each platform supports,
            so we check that first.
          </p>
          <p className="text-foreground">
            Accounts are opened in your business's name wherever possible, and your customer data
            stays under your control.
          </p>
        </div>
      </div>
    </Section>
  );
}

function Audience() {
  return (
    <Section labelledBy="audience-title">
      <SectionHeader id="audience-title" eyebrow="Fit" title="Who it's for" />
      <dl className="mt-12 md:mt-16">
        {AUDIENCE.map((row) => (
          <div
            key={row.who}
            className="grid gap-2 border-t border-border py-6 md:grid-cols-12 md:gap-12 last:border-b"
          >
            <dt className="text-[1.125rem] font-semibold tracking-[-0.015em] md:col-span-5">
              {row.who}
            </dt>
            <dd className="leading-relaxed text-muted-foreground md:col-span-7">{row.start}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Process() {
  return (
    <Section labelledBy="process-title">
      <SectionHeader
        id="process-title"
        eyebrow="Process"
        title="How a project runs"
        intro="A written scope comes before any paid work, so you know what will be set up and what we need from you."
      />
      <ol className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {PROCESS.map((step, index) => (
          <li key={step.title} className="border-t border-border py-6 lg:py-8">
            <p className="tech-label">Step {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-[1.125rem] font-semibold tracking-[-0.015em]">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <ButtonLink
          to="/contact"
          topic={TOPIC}
          arrow
          track={{ name: "talk_booking_setup", location: `${LOCATION}_process` }}
        >
          Talk about your booking setup
        </ButtonLink>
      </div>
    </Section>
  );
}

function Examples() {
  return (
    <Section labelledBy="examples-title">
      <SectionHeader
        id="examples-title"
        eyebrow="Examples, not client results"
        title="What a setup can look like"
        intro="Two illustrations of a booking and follow-up flow, where the tools involved support each step. They are examples, not results from client projects."
      />
      <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
        {EXAMPLES.map((example) => (
          <figure key={example.label} className="rounded-[1rem] border border-border p-6 sm:p-8">
            <figcaption className="tech-label">{example.label}</figcaption>
            <p className="mt-4 text-[1.0625rem] leading-relaxed">{example.body}</p>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function Faq() {
  return (
    <Section labelledBy="faq-title" id="faq">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2
            id="faq-title"
            className="mt-5 max-w-[16ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
          >
            Questions about booking and follow-up
          </h2>
        </div>
        <div className="border-t border-border lg:col-span-8">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group/faq border-b border-border">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.0625rem] leading-snug font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:text-[1.1875rem] [&::-webkit-details-marker]:hidden">
                <h3>{faq.question}</h3>
                <Plus
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-accent transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-open/faq:rotate-45"
                />
              </summary>
              <p className="max-w-[42rem] pb-7 leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
