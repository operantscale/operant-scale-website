import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * useReducedMotion, but hydration-safe: the first client render matches the server
 * (motion allowed), then the real preference applies. Use it whenever the value changes
 * what renders, not only how it animates.
 */
export function useReducedMotionSafe() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduce);
}
