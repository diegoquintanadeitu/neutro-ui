import { Loading } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Loading>Cargando tus pedidos…</Loading>
  );
}

export default {
  name: "Loading",
  description: "Aviso de carga de una pantalla o lista. Se ve y se anuncia.",
  code: `<Loading>Buscando vuelos…</Loading>`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
  ],
} satisfies Entry;
