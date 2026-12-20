import { Link } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <p>
      Lleva el h1, que es único por página, por eso se ve en los ejemplos: el <Link href="/ejemplo-panel.html">panel</Link> y la <Link href="/ejemplo-web.html">web</Link>.
    </p>
  );
}

export default {
  name: "PageHeader",
  builtWith: ["Heading", "ButtonGroup"],
  description: "Encabezado de una pantalla: título, bajada y acciones principales. Contiene el único h1.",
  code: `<PageHeader
  title="Pedidos"
  lead="Los de los últimos 30 días."
  actions={<Button variant="primary">Nuevo pedido</Button>}
/>`,
  examples: [
    { title: "En una página completa", Example: Example1 },
  ],
} satisfies Entry;
