// Piezas internas que comparten DatePicker, DateTimePicker y DateRangePicker.
import { useId, useRef, useState } from "react";
import type { InputHTMLAttributes, RefObject } from "react";
import { CalendarIcon } from "../icons.js";
import { Button } from "./Button.js";
import { Calendar } from "./Calendar.js";
import type { CalendarProps } from "./Calendar.js";
import { formatShort, parse } from "./dates.js";
import { useFloating, useOutsidePress } from "./floating.js";

export const DATE_TEXT = {
  open: "Elegir en el calendario",
  /** Ayuda por defecto, con una fecha de ejemplo. */
  hint: (example: string) => `Por ejemplo, ${example}.`,
  invalid: (example: string) => `Escribí la fecha completa, por ejemplo ${example}.`,
  before: (date: string) => `Elegí una fecha desde el ${date}.`,
  after: (date: string) => `Elegí una fecha hasta el ${date}.`,
  unavailable: "Esa fecha no está disponible.",
};
export type DateText = typeof DATE_TEXT;
export type DateLimits = {
  min?: string;
  max?: string;
  isDisabled?: (date: string) => boolean;
  locale?: string;
  weekStart?: 0 | 1;
};
export const EXAMPLE = "2026-03-14";

/** Campo de texto que entiende fechas: avisa el valor cuando está completo y el problema, al salir. */
export function useDateText(value: string, commit: (date: string) => void, { min, max, isDisabled, locale = "es-AR" }: DateLimits, text: DateText) {
  /** Lo que se está escribiendo; sin eso se ve la fecha elegida. */
  const [draft, setDraft] = useState<string>();
  const [problem, setProblem] = useState<string>();
  const check = (typed: string): { date: string; problem?: string } => {
    if (!typed.trim()) return { date: "" };
    const date = parse(typed, locale);
    if (!date) return { date: "", problem: text.invalid(formatShort(EXAMPLE, locale)) };
    if (min && date < min) return { date: "", problem: text.before(formatShort(min, locale)) };
    if (max && date > max) return { date: "", problem: text.after(formatShort(max, locale)) };
    if (isDisabled?.(date)) return { date: "", problem: text.unavailable };
    return { date };
  };
  return {
    problem,
    /** Al elegir en el calendario se descarta lo escrito. */
    reset: () => {
      setDraft(undefined);
      setProblem(undefined);
    },
    input: {
      type: "text",
      inputMode: "numeric",
      autoComplete: "off",
      className: "nu-input",
      value: draft ?? (value ? formatShort(value, locale) : ""),
      onChange: (e) => {
        setDraft(e.target.value);
        const { date } = check(e.target.value);
        if (date !== value) commit(date);
      },
      onBlur: () => {
        if (draft === undefined) return;
        const result = check(draft);
        setProblem(result.problem);
        // Un texto con error queda a la vista para poder corregirlo.
        if (!result.problem) setDraft(undefined);
      },
    } satisfies InputHTMLAttributes<HTMLInputElement>,
  };
}

/** Botón que abre un calendario pegado a `anchor`. Se cierra cuando `onPick` devuelve `true`. */
export function CalendarPopup({ anchor, label, disabled, onPick, ...calendar }: Omit<CalendarProps, "onSelect" | "text"> & { anchor: RefObject<HTMLElement | null>; label: string; disabled?: boolean; onPick: (date: string) => boolean }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const id = useId();
  const away = () => {
    if (popup.current?.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
    setOpen(false);
  };
  useFloating(open, anchor, popup, "start", away);
  useOutsidePress(open, () => setOpen(false), trigger, popup);
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <>
      <Button ref={trigger} iconOnly aria-label={label} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} disabled={disabled} onClick={() => setOpen(!open)}>
        <CalendarIcon />
      </Button>
      {open && (
        // Escucha Escape y la salida del foco de los controles de adentro.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
        <div
          ref={popup}
          id={id}
          role="dialog"
          // Safari no enfoca un botón al hacerle clic: el foco cae en el contenedor. Si no fuera este, se cerraría.
          tabIndex={-1}
          aria-label={label}
          popover="manual"
          className="nu-popup nu-calendar-popup"
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.preventDefault();
            e.stopPropagation();
            close();
          }}
          onBlur={(e) => {
            const next = e.relatedTarget;
            if (next && !e.currentTarget.contains(next) && next !== trigger.current) setOpen(false);
          }}
        >
          <Calendar {...calendar} focusOnMount onSelect={(date) => onPick(date) && close()} />
        </div>
      )}
    </>
  );
}
