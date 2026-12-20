import { Button, EmptyState, LinkButton } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <EmptyState action={<LinkButton href="#emptystate">Ver productos</LinkButton>}>Tu carrito está vacío.</EmptyState>
  );
}

function Example2() {
  return (
    <EmptyState action={<Button>Borrar filtros</Button>}>No encontramos zapatillas rojas en talle 45.</EmptyState>
  );
}

export default {
  name: "EmptyState",
  description: "Lista o pantalla sin datos: dice por qué está vacía y ofrece el próximo paso.",
  code: `<EmptyState action={<LinkButton href="/productos">Ver productos</LinkButton>}>Tu carrito está vacío.</EmptyState>`,
  examples: [
    { title: "Primera vez", Example: Example1 },
    { title: "Búsqueda sin resultados", Example: Example2 },
  ],
} satisfies Entry;
