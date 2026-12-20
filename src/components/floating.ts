import { useEffect, useLayoutEffect } from "react";
import type { RefObject } from "react";

type Ref = RefObject<HTMLElement | null>;
/** `right` va al costado; el resto, debajo. */
type Align = "start" | "center" | "end" | "right";
const GAP = 4;
const MARGIN = 8;

/** Debajo del ancla o, si no entra, arriba. Si no entra en ninguno de los dos, se corre para verse entero. */
function place(el: HTMLElement, from: HTMLElement, align: Align) {
  const a = from.getBoundingClientRect();
  // Primero el ancho: de él depende el alto.
  el.style.setProperty("--anchor-width", `${a.width}px`);
  const { width, height } = el.getBoundingClientRect();
  if (align === "right") {
    el.style.top = `${a.top + a.height / 2 - height / 2}px`;
    el.style.left = `${a.right + GAP}px`;
    return;
  }
  const below = a.bottom + GAP;
  const above = a.top - GAP - height;
  const left = align === "start" ? a.left : align === "end" ? a.right - width : a.left + a.width / 2 - width / 2;
  const lowest = window.innerHeight - MARGIN - height;
  el.style.top = `${below <= lowest ? below : above >= MARGIN ? above : Math.max(MARGIN, lowest)}px`;
  el.style.left = `${Math.max(MARGIN, Math.min(left, document.documentElement.clientWidth - width - MARGIN))}px`;
}

/**
 * Muestra `floating` pegado a `anchor`, en la capa superior del navegador (Popover API): ni una tabla con
 * desplazamiento ni un z-index lo tapan. Va abajo y, si no entra, arriba.
 */
export function useFloating(open: boolean, anchor: Ref, floating: Ref, align: Align = "start") {
  useLayoutEffect(() => {
    const el = floating.current;
    const from = anchor.current;
    if (!open || !el || !from) return;
    el.showPopover?.();
    const update = () => place(el, from, align);
    update();
    // `true`: también cuando se desplaza un contenedor de adentro de la página.
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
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
