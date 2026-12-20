import { Progress, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={5}>
      <Progress label="Subiendo fotos" value={3} max={8} detail="3 de 8" />
      <Progress label="Espacio usado" value={72} />
      <Progress label="Importando contactos" />
    </Stack>
  );
}

export default {
  name: "Progress",
  description: "Cuánto falta. Sin value indica que está en marcha pero no se sabe cuánto queda.",
  code: `<Progress label="Subiendo fotos" value={3} max={8} detail="3 de 8" />`,
  examples: [
    { title: "Con y sin total", Example: Example1 },
  ],
} satisfies Entry;
