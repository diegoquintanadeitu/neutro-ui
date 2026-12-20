import type { HTMLAttributes } from "react";
import { cx } from "./cx.js";

/** Escalón de la escala de espacios: --nu-space-1 a --nu-space-9. */
export type Space = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type Tag = "div" | "ul" | "ol" | "main" | "header" | "footer" | "section" | "nav";
type Base = HTMLAttributes<HTMLElement> & { as?: Tag };

// Safari deja de anunciar una lista cuando el CSS le saca las viñetas.
const listRole = (as: Tag) => (as === "ul" || as === "ol" ? { role: "list" } : {});

export type ContainerProps = Base & {
  /** `page` es el ancho de la página; `text`, el de una lectura cómoda; `full`, toda la pantalla. */
  width?: "page" | "text" | "full";
};

/** Centra el contenido y le da un ancho máximo y aire a los costados. */
export function Container({ as: T = "div", width = "page", className, ...rest }: ContainerProps) {
  return <T {...rest} className={cx("nu-container", className)} data-width={width === "page" ? undefined : width} />;
}

export type StackProps = Base & {
  /** `column` apila; `row` pone en fila y corta de renglón cuando no entra. */
  direction?: "column" | "row";
  gap?: Space;
  align?: "start" | "center" | "end" | "baseline";
  justify?: "center" | "end" | "between";
};

/** Separa sus hijos con un espacio parejo. Reemplaza a los márgenes sueltos. */
export function Stack({ as: T = "div", direction = "column", gap = 4, align, justify, className, ...rest }: StackProps) {
  return <T {...listRole(T)} {...rest} className={cx("nu-stack", className)} data-direction={direction === "row" ? direction : undefined} data-gap={gap} data-align={align} data-justify={justify} />;
}

export type GridProps = Base & {
  /** Ancho mínimo de cada columna. Entran todas las que el espacio permita, sin definir pantallas. */
  columns?: "sm" | "md" | "lg";
  gap?: Space;
};

/** Grilla que se acomoda sola al ancho disponible: en celular queda una columna. */
export function Grid({ as: T = "div", columns = "md", gap = 4, className, ...rest }: GridProps) {
  return <T {...listRole(T)} {...rest} className={cx("nu-grid", className)} data-columns={columns} data-gap={gap} />;
}
