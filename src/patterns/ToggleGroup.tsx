import type { ReactNode } from "react";
import { Button } from "../components/Button.js";

export type ToggleGroupProps<T extends string> = {
  /** Qué se elige: “Filtrar webs”. */
  label: string;
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
};

/** Filtros o vistas excluyentes a la vista. El elegido se marca con `aria-pressed`, no solo con color. */
export function ToggleGroup<T extends string>({ label, options, value, onChange }: ToggleGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="nu-toggles">
      {options.map((o) => (
        <Button key={o.value} size="sm" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </Button>
      ))}
    </div>
  );
}
