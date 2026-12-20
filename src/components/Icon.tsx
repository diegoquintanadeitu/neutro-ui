import type { ReactNode } from "react";

export type IconProps = {
  /** `md` acompaña el tamaño del texto; `sm` y `lg` son un poco menos y más. */
  size?: "sm" | "md" | "lg";
  /** Solo si el ícono dice algo que no está en el texto de al lado. Sin esto es decorativo y no se lee. */
  label?: string;
  /** Trazos sobre una grilla de 24 × 24. */
  children: ReactNode;
};

/** Base de todos los íconos: hereda color y tamaño del texto. Con trazos propios sirve para íconos de cada producto. */
export function Icon({ size = "md", label, children }: IconProps) {
  return (
    <svg
      className="nu-icon"
      data-size={size === "md" ? undefined : size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {children}
    </svg>
  );
}
