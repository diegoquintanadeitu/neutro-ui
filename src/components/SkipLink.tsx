import type { AnchorHTMLAttributes } from "react";
import { cx } from "./cx.js";

/** "Saltar al contenido": el primer elemento de la página, invisible hasta recibir foco con el teclado (WCAG 2.4.1). */
export function SkipLink({ href = "#contenido", className, children = "Saltar al contenido", ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...rest} className={cx("nu-skip", className)} href={href}>
      {children}
    </a>
  );
}
