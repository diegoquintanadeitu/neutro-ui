import { Stack, TextField } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={5}>
      <TextField label="Nombre y apellido" autoComplete="name" />
      <TextField label="Teléfono" type="tel" autoComplete="tel" hint="Solo si hay un problema con la entrega." />
    </Stack>
  );
}

function Example2() {
  return (
    <Stack gap={5}>
      <TextField label="Mail" type="email" autoComplete="email" required defaultValue="ana@correo" error="Falta el final, por ejemplo ana@correo.com" />
      <TextField label="Usuario" defaultValue="ana.perez" hint="No se puede cambiar." disabled />
    </Stack>
  );
}

export default {
  name: "TextField",
  description: "Campo de texto con etiqueta visible, ayuda y error conectados al campo.",
  code: `<TextField
  label="Mail"
  type="email"
  autoComplete="email"
  required
  hint="Ahí te mandamos la confirmación."
  error={error}
/>`,
  examples: [
    { title: "Datos de contacto", Example: Example1 },
    { title: "Estados", Example: Example2 },
  ],
} satisfies Entry;
