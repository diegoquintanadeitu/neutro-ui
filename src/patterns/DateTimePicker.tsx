import { useState } from "react";
import { DATE_TEXT, EXAMPLE } from "../components/dateField.js";
import { formatShort } from "../components/dates.js";
import { FieldGroup, useField } from "../components/fields.js";
import { DatePicker } from "./DatePicker.js";
import type { DatePickerProps } from "./DatePicker.js";

const TEXT = { ...DATE_TEXT, date: "Fecha", time: "Hora" };

export type DateTimePickerProps = Omit<DatePickerProps, "text"> & {
  /** Minutos entre un horario y el siguiente. */
  step?: number;
  text?: typeof TEXT;
};

/** Fecha y hora juntas, "AAAA-MM-DDTHH:mm" en la hora del lugar. Avisa el valor cuando están las dos. */
export function DateTimePicker({ label, hint, error, requiredText, value, defaultValue = "", onChange, name, required, disabled, className, step, text = TEXT, ...limits }: DateTimePickerProps) {
  const [parts, setParts] = useState(() => (value ?? defaultValue).split("T"));
  // Si el valor de afuera cambió, manda; si está vacío, queda lo que se lleva completado.
  const [date = "", time = ""] = value ? value.split("T") : parts;
  // La ayuda va en el grupo: así la fecha y la hora quedan alineadas.
  const help = hint ?? text.hint(formatShort(EXAMPLE, limits.locale ?? "es-AR"));
  const field = useField({ required, hint: help, error });
  const full = date && time ? `${date}T${time}` : "";
  const update = (nextDate: string, nextTime: string) => {
    setParts([nextDate, nextTime]);
    const next = nextDate && nextTime ? `${nextDate}T${nextTime}` : "";
    if (next !== full) onChange?.(next);
  };
  return (
    <FieldGroup {...{ label, hint: help, error, requiredText, className, field }}>
      <div className="nu-date-parts">
        <DatePicker {...limits} label={text.date} hint="" value={date} onChange={(next) => update(next, time)} required={required} requiredText="" disabled={disabled} text={text} />
        <div className="nu-field">
          <label className="nu-label" htmlFor={`${field.control.id}-time`}>
            {text.time}
          </label>
          <input id={`${field.control.id}-time`} type="time" className="nu-input" step={step ? step * 60 : undefined} required={required} disabled={disabled} value={time} onChange={(e) => update(date, e.target.value)} />
        </div>
      </div>
      {name && <input type="hidden" name={name} value={full} />}
    </FieldGroup>
  );
}
