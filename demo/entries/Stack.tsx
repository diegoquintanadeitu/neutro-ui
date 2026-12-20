import { Button, LinkButton, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={2} align="start">
      <strong>Ana Pérez</strong>
      <span>Av. Siempreviva 742, Córdoba</span>
      <LinkButton href="/direccion">Cambiar dirección</LinkButton>
    </Stack>
  );
}

function Example2() {
  return (
    <Stack direction="row" gap={3}>
      <Button>Cancelar</Button>
      <Button variant="primary">Guardar dirección</Button>
    </Stack>
  );
}

function Example3() {
  return (
    <Stack direction="row" gap={3} justify="between">
      <strong>Total</strong>
      <strong>$ 51.700</strong>
    </Stack>
  );
}

export default {
  name: "Stack",
  description: "Separa sus hijos con un espacio parejo, en columna o en fila. Reemplaza a los márgenes sueltos.",
  code: `<Stack gap={5}>…</Stack>
<Stack direction="row" gap={3} justify="between">…</Stack>`,
  examples: [
    { title: "En columna", Example: Example1 },
    { title: "En fila", Example: Example2 },
    { title: "En los extremos", Example: Example3 },
  ],
} satisfies Entry;
