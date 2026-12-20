import { useState } from "react";
import { Button, ButtonGroup, Stack } from "../../src";
import { ArrowRightIcon, CloseIcon, DownloadIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <ButtonGroup>
      <Button variant="primary">Guardar cambios</Button>
      <Button>Cancelar</Button>
      <Button variant="ghost">Omitir por ahora</Button>
      <Button variant="danger">Eliminar cuenta</Button>
    </ButtonGroup>
  );
}

function Example2() {
  return (
    <Stack direction="row" gap={3}>
      <Button size="sm">Editar</Button>
      <Button>Editar perfil</Button>
      <Button size="lg">Crear cuenta gratis</Button>
    </Stack>
  );
}

function Example3() {
  return (
    <Stack direction="row" gap={3}>
      <Button icon={<DownloadIcon />}>Descargar factura</Button>
      <Button iconEnd={<ArrowRightIcon />}>Continuar al pago</Button>
      <Button iconOnly aria-label="Cerrar">
        <CloseIcon />
      </Button>
    </Stack>
  );
}

function Example4() {
  const [loading, setLoading] = useState(false);
  const save = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2500);
  };
  return (
    <Stack direction="row" gap={3}>
      <Button variant="primary" loading={loading} loadingText="Guardando…" onClick={save}>
        Guardar (tocalo)
      </Button>
      <Button variant="primary" loading loadingText="Procesando pago…">
        Pagar
      </Button>
      <Button disabled>Sin stock</Button>
    </Stack>
  );
}

export default {
  name: "Button",
  description: "Botón de acción. Uno principal por bloque; danger solo para lo que destruye algo. Mientras carga conserva el foco, avisa que está ocupado e ignora los clics.",
  code: `<Button variant="primary" loading={saving} loadingText="Guardando…">Guardar cambios</Button>
<Button>Cancelar</Button>
<Button variant="danger">Eliminar cuenta</Button>
<Button iconOnly aria-label="Cerrar"><CloseIcon /></Button>`,
  examples: [
    { title: "Variantes", Example: Example1 },
    { title: "Tamaños", Example: Example2 },
    { title: "Con ícono", Example: Example3 },
    { title: "Estados", Example: Example4 },
  ],
} satisfies Entry;
