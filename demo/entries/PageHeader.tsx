import type { Entry } from "../entries";

function Example1() {
  return (
    <p>
      Lleva el h1, que es único por página, por eso acá no se muestra. Está en las páginas de ejemplo, en el menú de arriba.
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
