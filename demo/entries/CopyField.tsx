import { CopyField, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={4}>
      <CopyField label="Enlace para invitar a tu equipo" value="https://app.ejemplo.com/invitacion/8f3a21" />
      <CopyField label="Alias para transferir" value="tienda.ejemplo.pagos" />
    </Stack>
  );
}

export default {
  name: "CopyField",
  builtWith: ["Button"],
  description: "Un dato para copiar. Avisa que se copió y, si el navegador no deja, queda seleccionado.",
  code: `<CopyField label="Enlace de invitación" value={url} />`,
  examples: [
    { title: "Casos de uso", Example: Example1 },
  ],
} satisfies Entry;
