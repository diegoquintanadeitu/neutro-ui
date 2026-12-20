import { useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

type Ref = RefObject<HTMLElement | null>;
/** `right` va al costado; el resto, debajo. */
type Align = "start" | "center" | "end" | "right";
const GAP = 4;
const MARGIN = 8;

/**
 * Debajo del ancla o, si no entra, arriba. Si no entra en ninguno de los dos, se corre para verse entero.
 * Con `stayAbove` sigue arriba aunque ahora entre abajo. Devuelve si quedó arriba.
 */
function place(el: HTMLElement, from: HTMLElement, align: Align, stayAbove: boolean) {
  const a = from.getBoundingClientRect();
  // Primero el ancho y el lugar que hay: de ellos depende el alto.
  el.style.setProperty("--anchor-width", `${a.width}px`);
  el.style.setProperty("--anchor-room", `${Math.max(window.innerHeight - a.bottom, a.top) - GAP - MARGIN}px`);
  const { width, height } = el.getBoundingClientRect();
  if (align === "right") {
    el.style.top = `${a.top + a.height / 2 - height / 2}px`;
    el.style.left = `${a.right + GAP}px`;
    return false;
  }
  const below = a.bottom + GAP;
  const above = a.top - GAP - height;
  const left = align === "start" ? a.left : align === "end" ? a.right - width : a.left + a.width / 2 - width / 2;
  const lowest = window.innerHeight - MARGIN - height;
  const goesAbove = above >= MARGIN && (stayAbove || below > lowest);
  el.style.top = `${goesAbove ? above : below <= lowest ? below : Math.max(MARGIN, lowest)}px`;
  el.style.left = `${Math.max(MARGIN, Math.min(left, document.documentElement.clientWidth - width - MARGIN))}px`;
  return goesAbove;
}

/** Si lo que abrió el desplegable quedó tapado por las barras fijas (o fuera de la pantalla) al desplazarse. */
function hidden(from: HTMLElement) {
  const a = from.getBoundingClientRect();
  const covered = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const middle = a.top + a.height / 2;
  return middle < covered || middle > window.innerHeight;
}

/**
 * Muestra `floating` pegado a `anchor`, en la capa superior del navegador (Popover API): ni una tabla con
 * desplazamiento ni un z-index lo tapan. Va abajo y, si no entra, arriba. Como está por encima de todo, si al
 * desplazarse `anchor` queda tapado por una barra fija avisa con `onAway`, para cerrarlo.
 */
export function useFloating(open: boolean, anchor: Ref, floating: Ref, align: Align = "start", onAway?: () => void) {
  // Siempre el último aviso, sin volver a ubicar el desplegable cada vez que cambia.
  const away = useRef(onAway);
  useLayoutEffect(() => {
    away.current = onAway;
  });
  useLayoutEffect(() => {
    const el = floating.current;
    const from = anchor.current;
    if (!open || !el || !from) return;
    el.showPopover?.();
    let above = false;
    const update = () => {
      above = place(el, from, align, false);
    };
    update();
    const scrolled = (e: Event) => {
      // La lista que se desplaza por dentro no mueve al ancla.
      if (e.target instanceof Node && el.contains(e.target)) return;
      if (away.current && hidden(from)) return away.current();
      update();
    };
    // Si cambia de tamaño (una lista que se filtra) sigue pegado al ancla, y del mismo lado: no salta mientras se escribe.
    const resized = new ResizeObserver(() => {
      above = place(el, from, align, above);
    });
    resized.observe(el);
    resized.observe(from);
    // `true`: también cuando se desplaza un contenedor de adentro de la página.
    window.addEventListener("scroll", scrolled, true);
    window.addEventListener("resize", update);
    return () => {
      resized.disconnect();
      window.removeEventListener("scroll", scrolled, true);
      window.removeEventListener("resize", update);
      if (el.isConnected) el.hidePopover?.();
    };
  }, [open, anchor, floating, align]);
}

/** Avisa cuando se toca fuera de todos los elementos. */
export function useOutsidePress(active: boolean, onPress: () => void, ...inside: Ref[]) {
  useEffect(() => {
    if (!active) return;
    const listener = (e: PointerEvent) => {
      if (!inside.some((ref) => ref.current?.contains(e.target as Node))) onPress();
    };
    document.addEventListener("pointerdown", listener);
    return () => document.removeEventListener("pointerdown", listener);
  });
}
