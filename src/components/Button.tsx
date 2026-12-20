import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from "react";
import { cx } from "./cx.js";
import { externalAttrs, NEW_TAB_HINT } from "./Link.js";
import type { LinkProps } from "./Link.js";
import { VisuallyHidden } from "./VisuallyHidden.js";

type Look = {
  /** `primary`: la acción del bloque. `danger`: destruye algo. `ghost`: acción menor, sin marco. */
  variant?: "primary" | "secondary" | "danger" | "ghost";
  /** `sm` es para paneles densos; en pantallas táctiles vuelve a medir 44 px. */
  size?: "sm" | "md" | "lg";
  /** Solo un ícono: queda cuadrado y necesita `aria-label`. */
  iconOnly?: boolean;
  /** Ícono decorativo antes del texto. */
  icon?: ReactNode;
  /** Ícono decorativo después del texto. */
  iconEnd?: ReactNode;
};

/** Una sola clase; lo que no es por defecto va en atributos. */
const look = ({ variant, size, iconOnly }: Look, className?: string) => ({
  className: cx("nu-btn", className),
  "data-variant": variant === "secondary" ? undefined : variant,
  "data-size": size === "md" ? undefined : size,
  "data-icon-only": iconOnly ? "" : undefined,
});

export type ButtonProps = Look & ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement>; loading?: boolean; loadingText?: ReactNode };

/**
 * Botón de acción. Con `loading` ignora los clics y avisa que está ocupado, pero no se deshabilita:
 * un botón `disabled` pierde el foco y deja perdida a la persona que navega con teclado.
 */
export function Button({ variant, size, iconOnly, icon, iconEnd, loading = false, loadingText, type = "button", className, onClick, children, ...rest }: ButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // preventDefault también frena el envío del formulario si es `type="submit"`.
    if (loading) return e.preventDefault();
    onClick?.(e);
  };
  return (
    <button
      {...rest}
      type={type}
      {...look({ variant, size, iconOnly }, className)}
      onClick={handleClick}
      {...(loading ? { "aria-busy": true, "aria-disabled": true } : {})}
    >
      {loading ? <span className="nu-spinner" aria-hidden="true" /> : icon}
      {loading && loadingText ? loadingText : children}
      {iconEnd}
    </button>
  );
}

export type LinkButtonProps = Look & LinkProps;

/** Enlace con aspecto de botón: navega, así que sigue siendo un enlace para el lector de pantalla. */
export function LinkButton({ variant, size, iconOnly, icon, iconEnd, external, externalHint = NEW_TAB_HINT, rel, className, children, ...rest }: LinkButtonProps) {
  return (
    <a {...rest} {...externalAttrs(external, rel)} {...look({ variant, size, iconOnly }, className)}>
      {icon}
      {/* En un mismo elemento, para que el espacio del flex no separe el aviso del texto. */}
      <span>
        {children}
        {external && <VisuallyHidden> ({externalHint})</VisuallyHidden>}
      </span>
      {iconEnd}
    </a>
  );
}
