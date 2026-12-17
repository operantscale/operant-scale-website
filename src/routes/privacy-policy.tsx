import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Breadcrumbs } from "@/components/site/primitives";
import { trackEvent } from "@/lib/analytics";
import { getBreadcrumbSchema, jsonLd, pageHead, siteConfig } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    ...pageHead({
      title: "Privacy Policy | OperantScale",
      description:
        "How OperantScale handles the information you send through the contact form and how the website measures visits.",
      path: "/privacy-policy",
    }),
    scripts: [jsonLd(getBreadcrumbSchema([{ name: "Privacy Policy", path: "/privacy-policy" }]))],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-[4.5rem]">
        <article className="page-container pt-10 pb-[var(--section-space)] sm:pt-14 lg:pt-20">
          <Breadcrumbs current="Privacy Policy" />
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <header className="lg:col-span-4">
              <h1 className="display-lg">Privacy Policy</h1>
              <p className="tech-label mt-4">Last updated December 2026</p>
            </header>

            <div className="space-y-10 text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
              <section>
                <h2 className="text-lg font-medium text-foreground">Information we collect</h2>
                <p className="mt-3">
                  When you use the{" "}
                  <Link to="/contact" className="text-foreground underline underline-offset-4">
                    contact form
                  </Link>
                  , we collect what you choose to send: your name and email address, and, if you add
                  them, your business name, your website or Instagram profile, the area you'd like
                  help with and any details you write. We do not sell this information and we do not
                  use it for advertising.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium text-foreground">How we use it</h2>
                <p className="mt-3">
                  We use your message to read and reply to your enquiry, to prepare for a call if
                  you want one, and to keep a record of the conversation. If we go on to work
                  together, it helps us scope the work we agree in writing.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium text-foreground">Storage and retention</h2>
                <p className="mt-3">
                  Messages are stored in a managed database with access restricted to OperantScale,
                  and delivered to us by an email service. We keep them for as long as needed to
                  deal with your enquiry or our work together, and delete them on request.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium text-foreground">
                  Spam protection and analytics
                </h2>
                <p className="mt-3">
                  To stop automated spam, the form checks your IP address against recent
                  submissions. This check is held briefly in memory and not stored with your
                  message. We use Google Analytics to understand how the website is used, such as
                  which pages are visited and whether a form was sent. The contents of your message
                  are never sent to analytics.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium text-foreground">Your choices</h2>
                <p className="mt-3">
                  You can ask to see, correct or delete anything you've sent us by writing to{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    onClick={() => trackEvent("email_click", { location: "privacy_page" })}
                    className="text-foreground underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
