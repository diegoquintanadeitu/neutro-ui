import { useState } from "react";
import { Calendar } from "../../src";
import type { Entry } from "../entries";

/** Domingos y un feriado. */
const isClosed = (date: string) => new Date(`${date}T00:00Z`).getUTCDay() === 0 || date === "2026-03-24";

function Example1() {
  const [date, setDate] = useState("2026-03-12");
  return (
    <Calendar value={date} onSelect={setDate} min="2026-03-02" max="2026-05-29" isDisabled={isClosed} />
  );
}

export default {
  name: "Calendar",
  description: "Un mes para elegir un día. Flechas para moverse por día y semana, Re Pág y Av Pág por mes. Las fechas son textos AAAA-MM-DD, sin hora ni zona.",
  code: `<Calendar value={date} onSelect={setDate} min="2026-03-02" isDisabled={isHoliday} />`,
  examples: [
    { title: "Reservar un turno", Example: Example1 },
  ],
} satisfies Entry;
