import { useEffect, useRef, useState } from "react";

/**
 * "armed" hides the content just before it scrolls into view, "in" plays the reveal.
 * Server HTML has neither, so without JS or with reduced motion everything is visible.
 * Pair with `data-reveal={state}` and the `.blur-word` / `.fade-item` rules in styles.css.
 */
export function useRevealState<T extends HTMLElement = HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"idle" | "armed" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("armed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setState("in");
        observer.disconnect();
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, state };
}
