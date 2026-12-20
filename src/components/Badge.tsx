import type { HTMLAttributes } from "react";
import { cx } from "./cx.js";
import type { Tone } from "./types.js";

/** Etiqueta corta. El texto tiene que decir lo mismo que el color. */
export function Badge({ tone = "neutral", className, ...rest }: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span {...rest} className={cx("nu-badge", className)} data-tone={tone} />;
}
