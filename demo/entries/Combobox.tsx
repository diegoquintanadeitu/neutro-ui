import { Combobox, Stack } from "../../src";
import type { Entry } from "../entries";

const CITIES = ["Bahía Blanca", "Buenos Aires", "Córdoba", "Mar del Plata", "Mendoza", "Neuquén", "Paraná", "Posadas", "Rosario", "Salta", "San Juan", "San Miguel de Tucumán", "Santa Fe", "Ushuaia"].map((label) => ({ value: label, label }));
const PEOPLE = [
  { value: "ana", label: "Ana Pérez" },
  { value: "bruno", label: "Bruno Díaz" },
  { value: "carla", label: "Carla Gómez" },
];

function Example1() {
  return (
    <Stack gap={5}>
      <Combobox label="Ciudad de entrega" hint="Escribí las primeras letras." options={CITIES} />
      <Combobox label="Asignar a" options={PEOPLE} defaultValue="ana" />
    </Stack>
  );
}

function Example2() {
  return (
    <Combobox label="Ciudad de entrega" required options={CITIES} error="Elegí una ciudad de la lista." />
  );
}

export default {
  name: "Combobox",
  description: "Elegir de una lista larga escribiendo. No distingue acentos ni mayúsculas. Con pocas opciones conviene Select.",
  code: `<Combobox
  label="Ciudad"
  options={cities}
  value={city}
  onChange={setCity}
/>`,
  examples: [
    { title: "Búsqueda en una lista", Example: Example1 },
    { title: "Con error", Example: Example2 },
  ],
} satisfies Entry;
