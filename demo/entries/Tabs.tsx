import { Tabs, TagList } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Tabs
      label="Detalle del producto"
      items={[
        { id: "descripcion", label: "Descripción", content: <p>Campera impermeable con capucha, para lluvia y viento.</p> },
        { id: "medidas", label: "Medidas", content: <TagList label="Talles" items={["S", "M", "L", "XL"]} /> },
        { id: "opiniones", label: "Opiniones (12)", content: <p>4,6 de 5. La mayoría destaca que abriga sin pesar.</p> },
      ]}
    />
  );
}

export default {
  name: "Tabs",
  description: "Una vista a la vez dentro de la misma pantalla. Se cambia con las flechas, Inicio y Fin.",
  code: `<Tabs
  label="Detalle del producto"
  items={[
    { id: "descripcion", label: "Descripción", content: <p>…</p> },
    { id: "medidas", label: "Medidas", content: <p>…</p> },
  ]}
/>`,
  examples: [
    { title: "Detalle de un producto", Example: Example1 },
  ],
} satisfies Entry;
