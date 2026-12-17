import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

/** Every route in the site. Links are type-checked against this list. */
export type SitePath = "/" | "/solutions" | "/work" | "/about" | "/contact" | "/privacy" | "/terms";

type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost-inverse";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.9375rem] font-medium transition-[background-color,color,border-color,transform] duration-200 ease-out active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2";

const buttonVariants: Record<ButtonVariant, string> = {
  // Blue is the action colour: one primary button per view.
  primary: "bg-accent text-accent-foreground hover:bg-[#0052cc] focus-visible:outline-ring",
  secondary:
    "border border-border bg-transparent text-foreground hover:border-foreground focus-visible:outline-ring",
  inverse:
    "bg-background text-foreground hover:bg-white focus-visible:outline-[var(--brand-blue-soft)]",
  "ghost-inverse":
    "border border-ink-border text-ink-foreground hover:border-ink-foreground focus-visible:outline-[var(--brand-blue-soft)]",
};

type ButtonLinkProps = {
  to: SitePath;
  hash?: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  /** Analytics: name and location of this call to action. */
  track?: { name: string; location: string };
  arrow?: boolean;
};

export function ButtonLink({
  to,
  hash,
  variant = "primary",
  children,
  className,
  track,
  arrow = false,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      onClick={() => {
        if (track) trackEvent("cta_click", { cta_name: track.name, location: track.location });
      }}
      className={cn(buttonBase, buttonVariants[variant], arrow && "arrow-link", className)}
    >
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-4" />}
    </Link>
  );
}

/** Underlined text link with a moving arrow, for secondary navigation inside content. */
export function TextLink({
  to,
  hash,
  children,
  className,
  inverse = false,
}: {
  to: SitePath;
  hash?: string;
  children: ReactNode;
  className?: string;
  inverse?: boolean;
}) {
  return (
    <Link
      to={to}
      {...(hash ? { hash } : {})}
      className={cn(
        "arrow-link inline-flex items-center gap-2 text-[0.9375rem] font-medium underline decoration-1 underline-offset-[0.3em] transition-colors",
        inverse
          ? "text-ink-foreground decoration-ink-border hover:decoration-ink-foreground"
          : "text-foreground decoration-border hover:decoration-foreground",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Device frames for real screenshots                                  */
/* ------------------------------------------------------------------ */

type FrameImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type FrameProps = {
  image: FrameImage;
  className?: string;
  /** Hero images load eagerly with high priority; everything else is lazy. */
  priority?: boolean;
  /** Address bar text. */
  address?: string;
  /** CSS sizes hint for the image. */
  sizes?: string;
};

export function BrowserFrame({ image, className, priority = false, address, sizes }: FrameProps) {
  return (
    <figure
      className={cn(
        "frame-shadow overflow-hidden rounded-[0.75rem] border border-[#d5dce5] bg-white",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-3 border-b border-[#e3e8ee] bg-[#f6f7f9] px-3 sm:h-9">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 rounded-full bg-[#d5dce5]" />
          <span className="size-2 rounded-full bg-[#d5dce5]" />
          <span className="size-2 rounded-full bg-[#d5dce5]" />
        </span>
        {address && (
          <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 font-mono text-[0.6875rem] text-muted-foreground">
            {address}
          </span>
        )}
      </div>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        {...(priority ? { fetchPriority: "high" as const } : {})}
        {...(sizes ? { sizes } : {})}
        className="block h-auto w-full"
      />
    </figure>
  );
}

export function PhoneFrame({ image, className, priority = false, sizes }: FrameProps) {
  return (
    <figure
      className={cn(
        "frame-shadow overflow-hidden rounded-[1.6rem] border-[5px] border-[#0b2545] bg-[#0b2545]",
        className,
      )}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(sizes ? { sizes } : {})}
        className="block h-auto w-full rounded-[1.25rem]"
      />
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page structure                                                      */
/* ------------------------------------------------------------------ */

/** Visible breadcrumb for inner pages. Pair with getBreadcrumbSchema() in the route head. */
export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="tech-label">
      <ol className="flex items-center gap-2">
        <li>
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}

/** Opening block for inner pages: breadcrumb, H1 and a short introduction. */
export function PageIntro({
  current,
  title,
  children,
  aside,
}: {
  current: string;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="page-container pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20">
      <Breadcrumbs current={current} />
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 className="display-xl max-w-[16ch] lg:col-span-7">{title}</h1>
        {(children || aside) && (
          <div className="lg:col-span-5 lg:pb-2">
            {children && <div className="lede max-w-[34rem]">{children}</div>}
            {aside}
          </div>
        )}
      </div>
    </header>
  );
}

/**
 * The closing conversation prompt used at the end of every page.
 * Deliberately calm: one heading, one sentence, one button.
 */
export function ClosingCta({
  title = "A better way to run and grow your detailing business.",
  body = "Tell us how things work today, what you would like to fix first, and where you want the business to go. We will tell you honestly what we would do, and what we would leave alone.",
  location,
}: {
  title?: string;
  body?: string;
  location: string;
}) {
  return (
    <section aria-labelledby="closing-cta-title" className="border-t border-border">
      <div className="page-container grid gap-10 py-[var(--section-space)] lg:grid-cols-12">
        <h2 id="closing-cta-title" className="display-lg max-w-[18ch] lg:col-span-7">
          {title}
        </h2>
        <div className="lg:col-span-5 lg:pt-3">
          <p className="lede max-w-[32rem]">{body}</p>
          <ButtonLink
            to="/contact"
            className="mt-8"
            arrow
            track={{ name: "lets_talk", location }}
          >
            Let's Talk
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
