import type { ReactNode } from "react";
import { Link } from "../components/Link.js";
import { ArrowLeftIcon } from "../icons.js";

export type BackBarProps = {
  href: string;
  /** A dónde vuelve: “Volver a la tienda”. */
  children: ReactNode;
  /** Dónde está la persona: “Estás viendo una web de ejemplo”. */
  message?: ReactNode;
  /** Nombre de la región para el lector de pantalla. */
  label?: string;
};

/** Franja arriba de todo para volver al sitio del que se vino: una demo, una vista previa, el pago de una tienda. */
export function BackBar({ href, children, message, label = "Volver" }: BackBarProps) {
  return (
    <nav className="nu-back-bar" aria-label={label}>
      <Link href={href}>
        <ArrowLeftIcon />
        {children}
      </Link>
      {message && <span>{message}</span>}
    </nav>
  );
}
