import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

export interface MagicTextProps {
  text: string;
  className?: string;
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative inline-block">
      {/* Ghost copy keeps the word readable and holds its space before it fills in. */}
      <span aria-hidden="true" className="absolute inset-0 opacity-20">
        {children}
      </span>
      <motion.span className="inline-block" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Text whose words fill in one after another as it scrolls up the viewport.
 * Server HTML and reduced motion get plain full-strength text.
 */
export function MagicText({ text, className }: MagicTextProps) {
  const container = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start 0.9", "start 0.25"] });

  if (!ready || reduce)
    return (
      <p ref={container} className={cn(className)}>
        {text}
      </p>
    );

  const words = text.split(" ");
  return (
    <p ref={container} className={cn(className)}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <Word progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </Word>{" "}
        </Fragment>
      ))}
    </p>
  );
}
