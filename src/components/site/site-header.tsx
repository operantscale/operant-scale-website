import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { trackEvent } from "@/lib/analytics";
import { NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

function trackTalk(location: string) {
  trackEvent("cta_click", { cta_name: "lets_talk", location });
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return () => {};
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-border bg-background/95 backdrop-blur-md"
          : "border-transparent bg-background/70 backdrop-blur-sm",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <div className="page-container flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" aria-label="OperantScale home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ "aria-current": "page", className: "text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="relative rounded-full px-4 py-2 text-[0.9375rem] transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => trackTalk("header")}
            className="ml-3 inline-flex h-10 items-center rounded-full bg-foreground px-5 text-[0.875rem] font-medium text-background transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Let's Talk
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background md:hidden"
        >
          <nav aria-label="Mobile" className="page-container flex flex-col pt-4 pb-10">
            {[{ label: "Home", to: "/" as const }, ...NAV_LINKS].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ "aria-current": "page" }}
                className="flex min-h-16 items-center justify-between border-b border-border text-[1.625rem] font-medium tracking-[-0.02em]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => trackTalk("mobile_menu")}
              className="mt-8 inline-flex min-h-13 items-center justify-center rounded-full bg-accent px-6 text-base font-medium text-accent-foreground"
            >
              Let's Talk About Your Business
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
