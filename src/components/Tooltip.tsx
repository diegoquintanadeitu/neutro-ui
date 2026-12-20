import { cloneElement, useId, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { useFloating } from "./floating.js";

export type TooltipProps = {
  text: ReactNode;
  /** `right` es para barras verticales angostas. */
  side?: "bottom" | "right";
  /** El texto repite el nombre del control (un botón con solo un ícono): se ve, pero no se lee dos veces. */
  isName?: boolean;
  children: ReactElement<{ "aria-describedby"?: string }>;
};

/**
 * Aclaración breve al pasar el mouse o enfocar. Se puede leer con el puntero encima y se cierra con Escape (WCAG 1.4.13).
 * En pantallas táctiles no aparece: nunca pongas ahí algo indispensable.
 */
export function Tooltip({ text, side = "bottom", isName, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const id = useId();
  useFloating(open, anchor, tip, side === "right" ? "right" : "center", () => setOpen(false));
  return (
    // Solo escucha al control de adentro, que es el que recibe el foco.
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions
    <span
      ref={anchor}
      className="nu-tooltip-anchor"
      onPointerEnter={(e) => e.pointerType !== "touch" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        // Que el mismo Escape no cierre además la ventana que lo contiene.
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
      }}
    >
      {isName ? children : cloneElement(children, { "aria-describedby": id })}
      <span ref={tip} id={id} role="tooltip" aria-hidden={isName || undefined} popover="manual" className="nu-tooltip">
        {text}
      </span>
    </span>
  );
}
