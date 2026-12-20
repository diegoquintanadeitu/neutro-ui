import { Stack, Switch } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={5}>
      <Switch label="Tienda visible" hint="Apagala para hacer cambios sin recibir pedidos." defaultChecked />
      <Switch label="Avisos en el teléfono" />
    </Stack>
  );
}

function Example2() {
  return (
    <Switch label="Dominio propio" hint="Disponible en el plan Equipo." disabled />
  );
}

export default {
  name: "Switch",
  description: "Enciende o apaga algo que se aplica en el momento. Si hay que guardar después, va Checkbox.",
  code: `<Switch label="Mostrar mi tienda" checked={on} onChange={(e) => setOn(e.target.checked)} />`,
  examples: [
    { title: "Preferencias", Example: Example1 },
    { title: "Deshabilitado", Example: Example2 },
  ],
} satisfies Entry;
