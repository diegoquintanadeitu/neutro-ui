import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "./cx.js";
import { VisuallyHidden } from "./VisuallyHidden.js";

export const NEW_TAB_HINT = "se abre en otra pestaña";

type ExternalProps = {
  /** Abre en otra pestaña, con `rel="noopener"` y un aviso para lectores de pantalla. */
  external?: boolean;
  /** Texto del aviso; cambialo para traducirlo. */
  externalHint?: string;
};

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & ExternalProps & { href: string; children: ReactNode };

/** Atributos y aviso de un enlace externo; `rel` se suma a `noopener`. */
export function externalAttrs(external: boolean | undefined, rel: string | undefined) {
  if (!external) return { rel };
  return { target: "_blank", rel: [...new Set(["noopener", ...(rel?.split(/\s+/) ?? [])])].join(" ") };
}

/** Enlace de texto, siempre subrayado: no depende solo del color para reconocerse (WCAG 1.4.1). */
export function Link({ external, externalHint = NEW_TAB_HINT, rel, className, children, ...rest }: LinkProps) {
  return (
    <a {...rest} {...externalAttrs(external, rel)} className={cx("nu-link", className)}>
      {children}
      {external && <VisuallyHidden> ({externalHint})</VisuallyHidden>}
    </a>
  );
}
