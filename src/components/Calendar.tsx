import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons.js";
import { Button } from "./Button.js";
import { addDays, addMonths, clamp, format, today, weekOffset } from "./dates.js";

export const CALENDAR_TEXT = { previous: "Mes anterior", next: "Mes siguiente", month: "Mes", year: "Año" };

export type CalendarProps = {
  /** Fecha elegida, "AAAA-MM-DD". */
  value?: string;
  /** En lugar de `value`, para marcar un período. */
  range?: { start: string; end: string };
  onSelect: (date: string) => void;
  min?: string;
  max?: string;
  /** Días que no se pueden elegir: feriados, sin turnos. */
  isDisabled?: (date: string) => boolean;
  locale?: string;
  /** Primer día de la semana: 1 lunes, 0 domingo. */
  weekStart?: 0 | 1;
  /** Lleva el foco al día al aparecer, para cuando se abre desde un botón. */
  focusOnMount?: boolean;
  text?: typeof CALENDAR_TEXT;
};

/** Mes para elegir un día. Flechas por día y semana, Re Pág y Av Pág por mes, con Mayús por año (patrón de WAI-ARIA). */
export function Calendar({ value, range, onSelect, min, max, isDisabled, locale = "es-AR", weekStart = 1, focusOnMount = false, text = CALENDAR_TEXT }: CalendarProps) {
  const now = today();
  /** El día al que llega el teclado; define el mes que se ve. */
  const [cursor, setCursor] = useState(() => clamp(value || range?.start || now, min, max));
  const [hover, setHover] = useState<string>();
  const grid = useRef<HTMLTableElement>(null);
  const follow = useRef(focusOnMount);

  useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-date="${cursor}"]`)?.focus();
  }, [cursor]);

  const go = (date: string, focus = false) => {
    follow.current = focus;
    setCursor(clamp(date, min, max));
  };
  const blocked = (date: string) => Boolean((min && date < min) || (max && date > max) || isDisabled?.(date));
  const first = `${cursor.slice(0, 7)}-01`;
  const year = Number(cursor.slice(0, 4));
  const month = Number(cursor.slice(5, 7));
  const offset = weekOffset(first, weekStart);
  const days = Number(addDays(addMonths(first, 1), -1).slice(8));
  // Siempre seis semanas: si cambiara de alto, al pasar de mes la flecha se correría de abajo del dedo.
  const weeks = Array.from({ length: 6 }, (_, w) =>
    Array.from({ length: 7 }, (_day, d) => {
      const n = w * 7 + d - offset;
      return n >= 0 && n < days ? addDays(first, n) : null;
    }),
  );
  const [from, to] = [min ? Number(min.slice(0, 4)) : year - 100, max ? Number(max.slice(0, 4)) : year + 10];
  // Con el comienzo elegido, se adelanta el período hasta el día que se está por tocar.
  const end = range?.end || (range?.start ? hover : undefined);
  const [low, high] = range?.start && end ? [range.start, end].sort() : [];

  const onKeyDown = (e: KeyboardEvent) => {
    const move = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -weekOffset(cursor, weekStart)),
      End: () => addDays(cursor, 6 - weekOffset(cursor, weekStart)),
      PageUp: () => addMonths(cursor, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(cursor, e.shiftKey ? 12 : 1),
    }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = move();
    go(next, clamp(next, min, max) !== cursor);
    if (range) setHover(next);
  };

  return (
    <div className="nu-calendar">
      <div className="nu-calendar-head">
        <Button variant="ghost" iconOnly aria-label={text.previous} disabled={Boolean(min && first <= min)} onClick={() => go(addMonths(cursor, -1))}>
          <ChevronLeftIcon />
        </Button>
        <select className="nu-input" aria-label={text.month} value={month} onChange={(e) => go(addMonths(cursor, Number(e.target.value) - month))}>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i} value={i + 1}>
              {format(`2026-${String(i + 1).padStart(2, "0")}-01`, locale, { month: "long" })}
            </option>
          ))}
        </select>
        <select className="nu-input" aria-label={text.year} value={year} onChange={(e) => go(addMonths(cursor, (Number(e.target.value) - year) * 12))}>
          {Array.from({ length: to - from + 1 }, (_, i) => (
            <option key={i}>{from + i}</option>
          ))}
        </select>
        <Button variant="ghost" iconOnly aria-label={text.next} disabled={Boolean(max && addMonths(first, 1) > max)} onClick={() => go(addMonths(cursor, 1))}>
          <ChevronRightIcon />
        </Button>
      </div>
      <table ref={grid} role="grid" aria-label={format(cursor, locale, { month: "long", year: "numeric" })} aria-multiselectable={range ? true : undefined} onKeyDown={onKeyDown} onPointerLeave={() => setHover(undefined)}>
        <thead>
          <tr>
            {Array.from({ length: 7 }, (_, i) => {
              // 4 de enero de 2026 fue domingo.
              const day = addDays("2026-01-04", i + weekStart);
              return (
                <th key={i} scope="col" abbr={format(day, locale, { weekday: "long" })}>
                  {format(day, locale, { weekday: "short" }).slice(0, 2)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w} aria-hidden={week.some(Boolean) ? undefined : true}>
              {week.map((date, d) =>
                date ? (
                  <td key={d} aria-selected={range ? date === range.start || date === range.end || Boolean(low && high && date > low && date < high) : date === value} data-between={low && high && date > low && date < high ? "" : undefined}>
                    <button
                      type="button"
                      data-date={date}
                      tabIndex={date === cursor ? 0 : -1}
                      aria-label={format(date, locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      aria-current={date === now ? "date" : undefined}
                      aria-disabled={blocked(date) || undefined}
                      onPointerEnter={range ? () => setHover(date) : undefined}
                      onClick={() => {
                        if (blocked(date)) return;
                        go(date, true);
                        onSelect(date);
                      }}
                    >
                      {Number(date.slice(8))}
                    </button>
                  </td>
                ) : (
                  // Días de otro mes: celda vacía, no es un control.
                  // oxlint-disable-next-line jsx-a11y/control-has-associated-label
                  <td key={d} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
