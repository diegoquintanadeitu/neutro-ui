import { useRef, useState } from "react";
import { CalendarPopup, DATE_TEXT, EXAMPLE, useDateText } from "../components/dateField.js";
import type { DateLimits, DateText } from "../components/dateField.js";
import { formatShort } from "../components/dates.js";
import { Field, useField } from "../components/fields.js";
import type { FieldProps } from "../components/fields.js";

export type DatePickerProps = FieldProps &
  DateLimits & {
    /** "AAAA-MM-DD", o "" si está vacío. */
    value?: string;
    defaultValue?: string;
    onChange?: (date: string) => void;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
    text?: DateText;
  };

/** Una fecha, escrita o elegida en el calendario. Escribir es lo más rápido para una lejana, como un nacimiento. */
export function DatePicker({ label, hint, error, requiredText, value, defaultValue = "", onChange, name, required, disabled, className, text = DATE_TEXT, ...limits }: DatePickerProps) {
  const [local, setLocal] = useState(defaultValue);
  const date = value ?? local;
  const commit = (next: string) => {
    setLocal(next);
    onChange?.(next);
  };
  const typed = useDateText(date, commit, limits, text);
  const problem = error ?? typed.problem;
  const help = hint ?? text.hint(formatShort(EXAMPLE, limits.locale ?? "es-AR"));
  const field = useField({ required, hint: help, error: problem });
  const box = useRef<HTMLDivElement>(null);
  return (
    <Field {...{ label, hint: help, error: problem, requiredText, className, field }}>
      <div ref={box} className="nu-date">
        <input {...typed.input} {...field.control} disabled={disabled} />
        <CalendarPopup
          {...limits}
          anchor={box}
          label={text.open}
          disabled={disabled}
          value={date}
          onPick={(next) => {
            typed.reset();
            commit(next);
            return true;
          }}
        />
        {name && <input type="hidden" name={name} value={date} />}
      </div>
    </Field>
  );
}
