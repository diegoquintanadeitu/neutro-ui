import { Slider } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Slider label="Precio máximo" hint="Incluye el envío." min={5000} max={100000} step={5000} defaultValue={45000} format={(v) => `$ ${v.toLocaleString("es-AR")}`} />
  );
}

export default {
  name: "Slider",
  description: "Elegir un valor aproximado dentro de un rango. Si importa el número exacto, va TextField.",
  code: `<Slider label="Precio máximo" min={0} max={100000} step={5000} format={(v) => \`$ \${v}\`} />`,
  examples: [
    { title: "Filtro de precio", Example: Example1 },
  ],
} satisfies Entry;
