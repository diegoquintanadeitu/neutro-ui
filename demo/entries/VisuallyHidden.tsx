import { Button, Stack, VisuallyHidden } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={3} justify="between">
      <span>Mochila urbana</span>
      <Button size="sm">
        Quitar<VisuallyHidden> Mochila urbana del carrito</VisuallyHidden>
      </Button>
    </Stack>
  );
}

export default {
  name: "VisuallyHidden",
  description: "Texto que no se ve pero que el lector de pantalla sí lee, para completar lo que solo se entiende mirando.",
  code: `<Button>Quitar<VisuallyHidden> Mochila urbana del carrito</VisuallyHidden></Button>`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
  ],
} satisfies Entry;
