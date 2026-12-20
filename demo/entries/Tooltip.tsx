import { Button, Stack, Tooltip } from "../../src";
import { DownloadIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={4}>
      <Tooltip text="Descarga solo las filas filtradas, en CSV">
        <Button icon={<DownloadIcon />}>Exportar</Button>
      </Tooltip>
    </Stack>
  );
}

export default {
  name: "Tooltip",
  description: "Aclaración breve al pasar el mouse o enfocar. En pantallas táctiles no aparece: nunca pongas ahí algo indispensable.",
  code: `<Tooltip text="Descarga las filas filtradas">
  <Button>Exportar</Button>
</Tooltip>`,
  examples: [
    { title: "En una acción", Example: Example1 },
  ],
} satisfies Entry;
