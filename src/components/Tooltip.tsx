import { cloneElement, useId, useRef, useState } from "react";
import type { ReactElement } from "react";
import { useFloating } from "./floating.js";

/**
 * Aclaración breve al pasar el mouse o enfocar. Se puede leer con el puntero encima y se cierra con Escape (WCAG 1.4.13).
 * En pantallas táctiles no aparece: nunca pongas ahí algo indispensable.
 */
export function Tooltip({ text, children }: { text: string; children: ReactElement<{ "aria-describedby"?: string }> }) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const id = useId();
  useFloating(open, anchor, tip, "center");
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
      {cloneElement(children, { "aria-describedby": id })}
      <span ref={tip} id={id} role="tooltip" popover="manual" className="nu-tooltip">
        {text}
      </span>
    </span>
  );
}
