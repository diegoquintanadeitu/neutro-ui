import { DateRangePicker, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={5}>
      <DateRangePicker label="Estadía" min="2026-03-02" defaultValue={{ start: "2026-03-12", end: "2026-03-17" }} />
      <DateRangePicker label="Período del informe" max="2026-03-31" />
    </Stack>
  );
}

function Example2() {
  return (
    <DateRangePicker label="Vacaciones" defaultValue={{ start: "2026-03-20", end: "2026-03-10" }} />
  );
}

export default {
  name: "DateRangePicker",
  builtWith: ["Calendar", "Button", "TextField"],
  description: "Un período. Se escriben las dos fechas o se tocan en el calendario: primero el comienzo y después el final.",
  code: `<DateRangePicker label="Estadía" value={range} onChange={setRange} min="2026-03-02" />`,
  examples: [
    { title: "Reserva e informe", Example: Example1 },
    { title: "Con error", Example: Example2 },
  ],
} satisfies Entry;
