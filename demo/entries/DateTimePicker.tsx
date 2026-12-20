import { DateTimePicker } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <DateTimePicker label="Publicar el" defaultValue="2026-03-12T09:30" min="2026-03-02" step={15} />
  );
}

export default {
  name: "DateTimePicker",
  builtWith: ["DatePicker", "Calendar"],
  description: "Fecha y hora juntas. La hora usa el selector del sistema, que ya respeta el formato de cada persona.",
  code: `<DateTimePicker label="Publicar el" name="publicacion" step={15} onChange={setWhen} />`,
  examples: [
    { title: "Programar una publicación", Example: Example1 },
  ],
} satisfies Entry;
