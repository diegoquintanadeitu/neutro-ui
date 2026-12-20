import { useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export type TabsProps = {
  /** Qué agrupan: “Detalle del producto”. */
  label: string;
  items: { id: string; label: ReactNode; content: ReactNode }[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
};

/** Pestañas: una vista a la vez dentro de la misma pantalla. Se cambia con las flechas, Inicio y Fin (patrón de WAI-ARIA). */
export function Tabs({ label, items, value, defaultValue, onChange }: TabsProps) {
  const [local, setLocal] = useState(defaultValue ?? items[0]?.id);
  const current = value ?? local;
  const base = useId();
  const select = (id: string) => {
    setLocal(id);
    onChange?.(id);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = items.findIndex((t) => t.id === current);
    const next = { ArrowRight: (i + 1) % items.length, ArrowLeft: (i - 1 + items.length) % items.length, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(items[next].id);
    e.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next].focus();
  };
  return (
    <div className="nu-tabs">
      <div role="tablist" tabIndex={-1} aria-label={label} onKeyDown={onKeyDown}>
        {items.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-controls={`${base}-panel-${t.id}`}
            aria-selected={t.id === current}
            tabIndex={t.id === current ? 0 : -1}
            onClick={() => select(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`} tabIndex={0} hidden={t.id !== current}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
