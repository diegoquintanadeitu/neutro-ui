import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CalendarPopup, DATE_TEXT, EXAMPLE, useDateText } from "../components/dateField.js";
import type { DateLimits } from "../components/dateField.js";
import { formatShort } from "../components/dates.js";
import { FieldGroup, useField } from "../components/fields.js";
import type { FieldProps } from "../components/fields.js";

const TEXT = { ...DATE_TEXT, start: "Desde", end: "Hasta", order: "La fecha final tiene que ser igual o posterior a la inicial." };
export type DateRange = { start: string; end: string };
const EMPTY: DateRange = { start: "", end: "" };

export type DateRangePickerProps = FieldProps &
  DateLimits & {
    /** Dos fechas "AAAA-MM-DD"; "" en la que falta. */
    value?: DateRange;
    defaultValue?: DateRange;
    onChange?: (range: DateRange) => void;
    /** Nombres de los dos valores al enviar el formulario. */
    names?: DateRange;
    required?: boolean;
    disabled?: boolean;
    className?: string;
    text?: typeof TEXT;
  };

/** Un período. Se escriben las dos fechas o se tocan en el calendario: primero el comienzo y después el final. */
export function DateRangePicker({ label, hint, error, requiredText, value, defaultValue = EMPTY, onChange, names, required, disabled, className, text = TEXT, ...limits }: DateRangePickerProps) {
  const [local, setLocal] = useState(defaultValue);
  const range = value ?? local;
  const commit = (next: DateRange) => {
    setLocal(next);
    onChange?.(next);
  };
  const start = useDateText(range.start, (date) => commit({ ...range, start: date }), limits, text);
  const end = useDateText(range.end, (date) => commit({ ...range, end: date }), limits, text);
  const problem: ReactNode = error ?? start.problem ?? end.problem ?? (range.start && range.end && range.end < range.start ? text.order : undefined);
  const help = hint ?? text.hint(formatShort(EXAMPLE, limits.locale ?? "es-AR"));
  const field = useField({ required, hint: help, error: problem });
  const box = useRef<HTMLDivElement>(null);
  const id = useId();

  /** Devuelve si el período quedó completo. */
  const pick = (date: string) => {
    start.reset();
    end.reset();
    if (!range.start || range.end) {
      commit({ start: date, end: "" });
      return false;
    }
    commit(date < range.start ? { start: date, end: range.start } : { start: range.start, end: date });
    return true;
  };
  const part = (key: "start" | "end", typed: typeof start) => (
    <div className="nu-field">
      <label className="nu-label" htmlFor={`${id}-${key}`}>
        {text[key]}
      </label>
      <input {...typed.input} id={`${id}-${key}`} required={required} disabled={disabled} aria-invalid={field.control["aria-invalid"]} aria-describedby={field.control["aria-describedby"]} />
    </div>
  );
  return (
    <FieldGroup {...{ label, hint: help, error: problem, requiredText, className, field }}>
      <div ref={box} className="nu-date-parts">
        {part("start", start)}
        {part("end", end)}
        <CalendarPopup {...limits} anchor={box} label={text.open} disabled={disabled} range={range} onPick={pick} />
      </div>
      {names && (
        <>
          <input type="hidden" name={names.start} value={range.start} />
          <input type="hidden" name={names.end} value={range.end} />
        </>
      )}
    </FieldGroup>
  );
}
