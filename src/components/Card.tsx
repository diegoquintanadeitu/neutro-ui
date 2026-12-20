import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "./cx.js";
import { Heading } from "./Heading.js";
import type { HeadingLevel } from "./types.js";

export type CardProps = HTMLAttributes<HTMLElement> & {
  /** `article` si se entiende sola; `li` dentro de una lista; `div` si solo agrupa. */
  as?: "article" | "li" | "div";
};

/** Tarjeta: un marco con aire parejo. Para que un `article` tenga nombre, pasale `aria-labelledby` con el id de su título. */
export function Card({ as: Tag = "article", className, ...rest }: CardProps) {
  return <Tag {...rest} className={cx("nu-card", className)} />;
}

/** Encabezado de tarjeta: datos secundarios arriba y título. `level` respeta el orden de títulos de la página. */
export function CardHeader({ id, title, level = 3, meta }: { id?: string; title: ReactNode; level?: HeadingLevel; meta?: ReactNode }) {
  return (
    <div className="nu-card-header">
      {meta && <div className="nu-card-meta">{meta}</div>}
      <Heading id={id} level={level} size="md">
        {title}
      </Heading>
    </div>
  );
}
