// Fechas sin hora ni zona: siempre "AAAA-MM-DD". Las cuentas van en UTC para que un cambio de horario no corra un día.

const utc = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const toISO = (date: Date) => date.toISOString().slice(0, 10);
const pad = (n: number) => String(n).padStart(2, "0");

export const today = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};
export const addDays = (iso: string, days: number) => {
  const date = utc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toISO(date);
};
/** Mismo día del otro mes o, si no existe, el último: 31 de enero más un mes es 28 o 29 de febrero. */
export const addMonths = (iso: string, months: number) => {
  const date = utc(iso);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  date.setUTCDate(Math.min(day, new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()));
  return toISO(date);
};
/** Cuántos días pasaron desde el comienzo de la semana (0 domingo, 1 lunes). */
export const weekOffset = (iso: string, weekStart: number) => (utc(iso).getUTCDay() - weekStart + 7) % 7;
export const clamp = (iso: string, min?: string, max?: string) => (min && iso < min ? min : max && iso > max ? max : iso);

export const format = (iso: string, locale: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(utc(iso));
const NUMERIC = { day: "2-digit", month: "2-digit", year: "numeric" } as const;
export const formatShort = (iso: string, locale: string) => format(iso, locale, NUMERIC);

/** Lee una fecha escrita a mano en el orden de ese idioma: 14/3/26, 14-03-2026 o 14032026. `null` si no existe. */
export function parse(text: string, locale: string): string | null {
  const order = new Intl.DateTimeFormat(locale, NUMERIC).formatToParts(new Date(2006, 10, 22)).flatMap((p) => (p.type === "day" || p.type === "month" || p.type === "year" ? p.type : []));
  let numbers: string[] = text.match(/\d+/g) ?? [];
  if (numbers.length === 1 && numbers[0].length === 8) {
    let at = 0;
    const digits = numbers[0];
    numbers = order.map((part) => digits.slice(at, (at += part === "year" ? 4 : 2)));
  }
  if (numbers.length !== 3) return null;
  const get = (part: string) => Number(numbers[order.indexOf(part as (typeof order)[number])]);
  const [y, m, d] = [get("year"), get("month"), get("day")];
  const year = y < 100 ? 2000 + y : y;
  if (year < 1000 || year > 9999) return null;
  const date = new Date(Date.UTC(year, m - 1, d));
  // 31/02 se convertiría en marzo: si no da la misma fecha, no existe.
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? toISO(date) : null;
}
