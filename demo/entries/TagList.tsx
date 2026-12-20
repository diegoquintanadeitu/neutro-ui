import { TagList } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <TagList label="Incluye" items={["Wifi", "Desayuno", "Cochera", "Acepta mascotas", "Cancelación gratis"]} />
  );
}

export default {
  name: "TagList",
  description: "Lista de palabras clave, con un nombre para el lector de pantalla.",
  code: `<TagList label="Categorías" items={["Cocina", "Jardín"]} />`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
  ],
} satisfies Entry;
