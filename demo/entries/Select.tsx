import { Select, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Select label="Provincia" autoComplete="address-level1" hint="Define el costo del envío." defaultValue="Córdoba">
      <option>Buenos Aires</option>
      <option>Córdoba</option>
      <option>Mendoza</option>
      <option>Santa Fe</option>
    </Select>
  );
}

function Example2() {
  return (
    <Stack gap={4}>
      <Select label="Talle" required error="Elegí un talle para agregarlo al carrito." defaultValue="">
        <option value="" disabled>
          Elegí uno
        </option>
        <option>S</option>
        <option>M</option>
        <option>L</option>
      </Select>
      <Select label="Moneda" hint="Se define al crear la cuenta." disabled>
        <option>Pesos argentinos</option>
      </Select>
    </Stack>
  );
}

export default {
  name: "Select",
  description: "Lista de opciones nativa: en el teléfono abre el selector del sistema.",
  code: `<Select label="Provincia" autoComplete="address-level1" required defaultValue="">
  <option value="" disabled>Elegí una</option>
  <option>Buenos Aires</option>
</Select>`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
    { title: "Estados", Example: Example2 },
  ],
} satisfies Entry;
