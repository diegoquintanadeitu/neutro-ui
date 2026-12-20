import type { HTMLAttributes } from "react";
import { cx } from "./cx.js";

type Size = "sm" | "md" | "lg" | "xl";
const BY_LEVEL: Record<number, Size> = { 1: "xl", 2: "lg", 3: "md" };

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Lugar en la estructura de la página, sin saltear niveles (WCAG 1.3.1). */
  level: 1 | 2 | 3 | 4 | 5 | 6;
  /** Tamaño visual, independiente del nivel. Por defecto sale del nivel. */
  size?: Size;
};

/** Título. El nivel es para la estructura y el tamaño para la vista: no hace falta elegir un nivel por cómo se ve. */
export function Heading({ level, size = BY_LEVEL[level] ?? "sm", className, ...rest }: HeadingProps) {
  const H = `h${level}` as const;
  return <H {...rest} className={cx("nu-heading", className)} data-size={size} />;
}
