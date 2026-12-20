import { TextArea } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <TextArea label="¿En qué te ayudamos?" hint="Si es por un pedido, incluí el número." />
  );
}

function Example2() {
  return (
    <TextArea label="Motivo de la devolución" required error="Contanos el motivo para poder aprobarla." />
  );
}

export default {
  name: "TextArea",
  description: "Texto de varias líneas. Crece a medida que se escribe.",
  code: `<TextArea label="¿Qué pasó?" hint="Con detalles lo resolvemos más rápido." />`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
    { title: "Con error", Example: Example2 },
  ],
} satisfies Entry;
