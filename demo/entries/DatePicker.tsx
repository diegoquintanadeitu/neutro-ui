import { DatePicker, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={5}>
      <DatePicker label="Fecha de entrega" defaultValue="2026-03-12" min="2026-03-02" hint="De lunes a sábado." isDisabled={(d) => new Date(`${d}T00:00Z`).getUTCDay() === 0} />
      <DatePicker label="Fecha de nacimiento" max="2026-03-01" />
    </Stack>
  );
}

function Example2() {
  return (
    <Stack gap={5}>
      <DatePicker label="Vencimiento" required error="Falta la fecha de vencimiento." />
      <DatePicker label="Alta de la cuenta" defaultValue="2024-08-05" disabled />
    </Stack>
  );
}

export default {
  name: "DatePicker",
  builtWith: ["Calendar", "Button", "TextField"],
  description: "Una fecha, escrita o elegida en el calendario. Entiende 14/3/26, 14-03-2026 y 14032026, y avisa si no existe o está fuera de los límites.",
  code: `<DatePicker label="Fecha de entrega" name="entrega" min="2026-03-02" onChange={setDate} />`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
    { title: "Estados", Example: Example2 },
  ],
} satisfies Entry;
