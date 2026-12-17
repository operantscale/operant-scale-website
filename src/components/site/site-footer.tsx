import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { trackEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/seo";
import { SOLUTION_AREAS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="page-container pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="OperantScale home" className="inline-block">
              <span className="block brightness-0 invert">
                <Logo />
              </span>
            </Link>
            <p className="mt-6 max-w-[30rem] text-[0.9375rem] leading-7 text-ink-muted">
              Websites, booking systems and marketing for automotive detailing businesses. We work
              remotely, so where you are is rarely a barrier.
            </p>
          </div>

          <nav aria-label="Solutions" className="lg:col-span-3">
            <p className="text-sm text-ink-muted">Solutions</p>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              {SOLUTION_AREAS.map((area) => (
                <li key={area.id}>
                  <Link
                    to="/solutions"
                    hash={area.id}
                    className="text-ink-foreground/90 hover:text-ink-foreground hover:underline hover:underline-offset-4"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <p className="text-sm text-ink-muted">Company</p>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              {(
                [
                  ["Work", "/work"],
                  ["About", "/about"],
                  ["Contact", "/contact"],
                ] as const
              ).map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-ink-foreground/90 hover:text-ink-foreground hover:underline hover:underline-offset-4"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="text-sm text-ink-muted">Get in touch</p>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={() => trackEvent("email_click", { location: "footer" })}
                  className="break-all text-ink-foreground/90 hover:text-ink-foreground hover:underline hover:underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-foreground/90 hover:text-ink-foreground hover:underline hover:underline-offset-4"
                >
                  Instagram
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink-border pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OperantScale</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-ink-foreground">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-ink-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
