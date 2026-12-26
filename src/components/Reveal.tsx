import { useLayoutEffect, useRef } from "react";
import type { HTMLAttributes } from "react";
import { cx } from "./cx.js";

export type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: "div" | "li" | "section" | "article" | "header" | "figure" | "p";
  /** Desde dónde entra: `below` sube, `start` viene del costado donde empieza el texto, `near` crece en el lugar. */
  from?: "below" | "start" | "near";
  /** Posición en un grupo que aparece junto: cada uno espera un poco más que el anterior. */
  order?: number;
};

/**
 * Su contenido entra la primera vez que se lo ve, al cargar o al bajar por la página. Es solo presentación: sin
 * JavaScript, al imprimir o si la persona pidió menos movimiento, el contenido está siempre a la vista.
 */
export function Reveal({ as: T = "div", from = "below", order = 0, className, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    // Lo que ya está en pantalla entra solo, con el CSS. Se hace esperar únicamente a lo que está más abajo.
    if (typeof IntersectionObserver === "undefined" || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.waiting = "";
    // El margen de arriba cuenta como visto lo que se pasó de largo al saltar a otra sección.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        delete el.dataset.waiting;
        seen.disconnect();
      },
      { rootMargin: "1000000px 0px 0px 0px" },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      delete el.dataset.waiting;
    };
  }, []);
  return <T {...rest} ref={ref as never} className={cx("nu-reveal", className)} data-from={from} style={order ? { ...style, "--reveal-order": order } as typeof style : style} />;
}
