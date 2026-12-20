import { Button, Stack, useToast } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const toast = useToast();
  return (
    <Stack direction="row" gap={3}>
      <Button onClick={() => toast({ tone: "ok", message: "Cambios guardados" })}>Guardar</Button>
      <Button onClick={() => toast({ message: "Pedido 1042 archivado", action: { label: "Deshacer", onClick: () => toast({ message: "Pedido restaurado" }) } })}>Archivar pedido</Button>
      <Button onClick={() => toast({ tone: "bad", message: "No hay conexión. Los cambios no se guardaron." })}>Guardar sin conexión</Button>
    </Stack>
  );
}

export default {
  name: "ToastProvider",
  builtWith: ["Button", "Icon"],
  description: "Avisos breves (toast) que aparecen abajo sin interrumpir. Los errores y los que tienen una acción quedan hasta que se cierran; el resto se va solo, salvo que se lo esté leyendo.",
  code: `// Una vez, envolviendo la aplicación:
<ToastProvider>…</ToastProvider>

// En cualquier componente:
const toast = useToast();
toast({ tone: "ok", message: "Cambios guardados" });
toast({ message: "Pedido archivado", action: { label: "Deshacer", onClick: restore } });`,
  examples: [
    { title: "Tipos de aviso", Example: Example1 },
  ],
} satisfies Entry;
