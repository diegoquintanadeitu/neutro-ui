import { Heading, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={4}>
      <Heading level={4} size="xl">
        Todo para tu próxima salida
      </Heading>
      <Heading level={4} size="lg">
        Productos destacados
      </Heading>
      <Heading level={4} size="md">
        Resumen del pedido
      </Heading>
      <Heading level={4} size="sm">
        Dirección de entrega
      </Heading>
    </Stack>
  );
}

export default {
  name: "Heading",
  description: "Título. El nivel es para la estructura de la página y el tamaño para la vista: se eligen por separado.",
  code: `<Heading level={2}>Productos destacados</Heading>
<Heading level={2} size="md">Resumen del pedido</Heading>`,
  examples: [
    { title: "Tamaños", Example: Example1 },
  ],
} satisfies Entry;
