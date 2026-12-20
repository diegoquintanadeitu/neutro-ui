import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronDownIcon } from "../icons.js";
import { Field, useField } from "./fields.js";
import type { FieldProps } from "./fields.js";
import { useFloating } from "./floating.js";

export type ComboboxProps = FieldProps & {
  options: { value: string; label: string }[];
  value?: string;
  defaultValue?: string;
  /** Valor elegido, o "" si se borró. */
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  /** Lo que se muestra y se anuncia cuando nada coincide. */
  emptyText?: string;
};

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Elegir de una lista larga escribiendo. Ignora acentos y mayúsculas. Con pocas opciones conviene `Select`. */
export function Combobox({ label, hint, error, requiredText, options, value, defaultValue = "", onChange, name, required, disabled, className, emptyText = "Sin resultados" }: ComboboxProps) {
  const field = useField({ required, hint, error });
  const listId = useId();
  const [local, setLocal] = useState(defaultValue);
  const selected = options.find((o) => o.value === (value ?? local));
  /** Lo que se está escribiendo; sin eso se ve la opción elegida. */
  const [query, setQuery] = useState<string>();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  useFloating(open, box, list, "start", () => setOpen(false));

  const shown = query ? options.filter((o) => plain(o.label).includes(plain(query))) : options;
  const choose = (next: string) => {
    setLocal(next);
    onChange?.(next);
    setQuery(undefined);
    setOpen(false);
    setActive(-1);
  };
  const move = (to: number) => {
    setOpen(true);
    setActive(to);
    list.current?.children[to]?.scrollIntoView?.({ block: "nearest" });
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!shown.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      move(open && active >= 0 ? (active + step + shown.length) % shown.length : step > 0 ? 0 : shown.length - 1);
    } else if (e.key === "Enter" && open && shown[active]) {
      e.preventDefault(); // elige; no envía el formulario
      choose(shown[active].value);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      setQuery(undefined);
    }
  };

  return (
    <Field {...{ label, hint, error, requiredText, className, field }}>
      <div ref={box} className="nu-select">
        <input
          {...field.control}
          type="text"
          role="combobox"
          className="nu-input"
          autoComplete="off"
          disabled={disabled}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && shown[active] ? `${listId}-${active}` : undefined}
          value={query ?? selected?.label ?? ""}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(-1);
            setOpen(true);
            if (!e.target.value) {
              setLocal("");
              onChange?.("");
            }
          }}
          onClick={() => setOpen(true)}
          onKeyDown={onKeyDown}
          onBlur={() => {
            // Un texto a medias no es una opción: vuelve a la elegida.
            setOpen(false);
            setQuery(undefined);
          }}
        />
        <ChevronDownIcon />
        {name && <input type="hidden" name={name} value={selected?.value ?? ""} />}
      </div>
      {open && (
        <ul ref={list} id={listId} role="listbox" aria-label={typeof label === "string" ? label : undefined} popover="manual" className="nu-popup nu-options">
          {shown.map((o, i) => (
            // El teclado se maneja desde el campo, que nunca pierde el foco.
            // oxlint-disable-next-line jsx-a11y/click-events-have-key-events
            <li
              key={o.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={o.value === selected?.value}
              data-active={i === active ? "" : undefined}
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(o.value)}
            >
              {o.label}
            </li>
          ))}
          {!shown.length && (
            <li role="option" aria-selected={false} aria-disabled="true">
              {emptyText}
            </li>
          )}
        </ul>
      )}
      <span role="status" className="nu-sr">
        {open && query ? (shown.length ? `${shown.length}` : emptyText) : ""}
      </span>
    </Field>
  );
}
