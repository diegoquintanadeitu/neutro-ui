import { useEffect, useRef, useState } from "react";
import { Button } from "../components/Button.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons.js";

const TEXT = { label: "Paginación", previous: "Página anterior", next: "Página siguiente", page: (n: number) => `Página ${n}` };

export type PaginationProps = { page: number; pages: number; onChange: (page: number) => void; text?: typeof TEXT };

/**
 * Las páginas a mostrar en `slots` lugares, siempre los mismos: la primera, la última, la actual con sus vecinas y
 * `null` donde se saltean páginas. Así el ancho no cambia al avanzar y las flechas no se corren de abajo del dedo.
 */
export function pageSlots(page: number, pages: number, slots: number): (number | null)[] {
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (pages <= slots) return range(1, pages);
  const side = (slots - 5) / 2;
  if (page <= slots - 3) return [...range(1, slots - 2), null, pages];
  if (page >= pages - (slots - 4)) return [1, null, ...range(pages - (slots - 3), pages)];
  return [1, null, ...range(page - side, page + side), null, pages];
}

/** Recorrer una lista larga de a páginas. Muestra la primera, la última y las cercanas a la actual, siempre con el mismo ancho. */
export function Pagination({ page, pages, onChange, text = TEXT }: PaginationProps) {
  const list = useRef<HTMLUListElement>(null);
  // Siete lugares entre las flechas; si no entran en un renglón, cinco.
  const [slots, setSlots] = useState(7);
  useEffect(() => {
    const el = list.current;
    const button = el?.querySelector<HTMLElement>(".nu-btn");
    if (!el || !button) return;
    const fit = () => {
      // Sin medidas (todavía oculta, o fuera de un navegador) se queda como está.
      if (!el.clientWidth) return;
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      setSlots((el.clientWidth + gap) / (button.offsetWidth + gap) >= 9 ? 7 : 5);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <nav aria-label={text.label} className="nu-pagination">
      <ul ref={list} role="list">
        <li>
          <Button iconOnly aria-label={text.previous} disabled={page <= 1} onClick={() => onChange(page - 1)}>
            <ChevronLeftIcon />
          </Button>
        </li>
        {pageSlots(page, pages, slots).map((n, i) =>
          n === null ? (
            // Las páginas salteadas no son un control: se ven pero no se anuncian.
            <li key={`gap-${i}`} className="nu-pagination-gap" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={n}>
              <Button iconOnly variant={n === page ? "primary" : "ghost"} aria-label={text.page(n)} aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>
                {n}
              </Button>
            </li>
          ),
        )}
        <li>
          <Button iconOnly aria-label={text.next} disabled={page >= pages} onClick={() => onChange(page + 1)}>
            <ChevronRightIcon />
          </Button>
        </li>
      </ul>
    </nav>
  );
}
