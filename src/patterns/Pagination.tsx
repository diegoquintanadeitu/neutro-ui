import { Button } from "../components/Button.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons.js";

const TEXT = { label: "Paginación", previous: "Página anterior", next: "Página siguiente", page: (n: number) => `Página ${n}` };

export type PaginationProps = { page: number; pages: number; onChange: (page: number) => void; text?: typeof TEXT };

/** Recorrer una lista larga de a páginas. Muestra la primera, la última y las cercanas a la actual. */
export function Pagination({ page, pages, onChange, text = TEXT }: PaginationProps) {
  const near = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  return (
    <nav aria-label={text.label} className="nu-pagination">
      <ul role="list">
        <li>
          <Button iconOnly aria-label={text.previous} disabled={page <= 1} onClick={() => onChange(page - 1)}>
            <ChevronLeftIcon />
          </Button>
        </li>
        {near.map((n, i) => (
          <li key={n} data-gap-before={i > 0 && n - near[i - 1] > 1 ? "" : undefined}>
            <Button iconOnly variant={n === page ? "primary" : "ghost"} aria-label={text.page(n)} aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>
              {n}
            </Button>
          </li>
        ))}
        <li>
          <Button iconOnly aria-label={text.next} disabled={page >= pages} onClick={() => onChange(page + 1)}>
            <ChevronRightIcon />
          </Button>
        </li>
      </ul>
    </nav>
  );
}
