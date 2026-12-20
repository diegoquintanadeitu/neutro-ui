import { FileField, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <FileField label="Comprobante de pago" accept=".pdf,image/*" hint="PDF o imagen, hasta 5 MB." />
  );
}

function Example2() {
  return (
    <Stack gap={5}>
      <FileField label="Fotos del producto" multiple required error="Subí al menos una foto." />
      <FileField label="Logo" hint="Disponible en el plan Equipo." disabled />
    </Stack>
  );
}

export default {
  name: "FileField",
  description: "Subir archivos, eligiéndolos o soltándolos encima.",
  code: `<FileField label="Comprobante" accept=".pdf,image/*" hint="PDF o imagen, hasta 5 MB." />`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
    { title: "Estados", Example: Example2 },
  ],
} satisfies Entry;
