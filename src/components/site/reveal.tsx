import { Fragment, type CSSProperties } from "react";

/** Splits text into words that lift out of a blur one after another. */
export function BlurWords({
  text,
  start,
  className,
}: {
  text: string;
  start: number;
  className?: string;
}) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      <span
        className={`blur-word inline-block ${className ?? ""}`}
        style={{ "--d": `${start + index * 55}ms` } as CSSProperties}
      >
        {word}
      </span>{" "}
    </Fragment>
  ));
}
