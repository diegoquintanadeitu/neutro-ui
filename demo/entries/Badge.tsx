import { Badge, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={3}>
      <Badge>Borrador</Badge>
      <Badge tone="accent">Nuevo</Badge>
      <Badge tone="ok">Entregado</Badge>
      <Badge tone="warn">Pago pendiente</Badge>
      <Badge tone="bad">Cancelado</Badge>
    </Stack>
  );
}

export default {
  name: "Badge",
  description: "Etiqueta corta de estado. El texto dice lo mismo que el color.",
  code: `<Badge tone="ok">Entregado</Badge>`,
  examples: [
    { title: "Tonos", Example: Example1 },
  ],
} satisfies Entry;
