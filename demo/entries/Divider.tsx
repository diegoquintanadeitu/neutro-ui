import { Button, Divider, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={4}>
      <span>Subtotal: $ 48.200</span>
      <Divider />
      <strong>Total: $ 51.700</strong>
    </Stack>
  );
}

function Example2() {
  return (
    <Stack gap={4}>
      <Button variant="primary">Ingresar con mi mail</Button>
      <Divider>o</Divider>
      <Button>Ingresar con Google</Button>
    </Stack>
  );
}

export default {
  name: "Divider",
  description: "Separa grupos de contenido, con o sin texto.",
  code: `<Divider>o</Divider>`,
  examples: [
    { title: "Simple", Example: Example1 },
    { title: "Con texto", Example: Example2 },
  ],
} satisfies Entry;
