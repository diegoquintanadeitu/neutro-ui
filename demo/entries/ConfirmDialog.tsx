import { useState } from "react";
import { Button, ConfirmDialog, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const [open, setOpen] = useState<"publish" | "delete">();
  const close = () => setOpen(undefined);
  return (
    <Stack direction="row" gap={3}>
      <Button onClick={() => setOpen("publish")}>Publicar cambios</Button>
      <Button variant="danger" onClick={() => setOpen("delete")}>
        Eliminar proyecto
      </Button>
      <ConfirmDialog open={open === "publish"} title="¿Publicar los cambios?" confirmLabel="Publicar" onConfirm={close} onCancel={close}>
        Se van a ver en tu tienda en unos minutos.
      </ConfirmDialog>
      <ConfirmDialog open={open === "delete"} title="¿Eliminar el proyecto?" confirmLabel="Eliminar proyecto" danger onConfirm={close} onCancel={close}>
        Se borran sus archivos y 12 personas pierden el acceso. No se puede deshacer.
      </ConfirmDialog>
    </Stack>
  );
}

export default {
  name: "ConfirmDialog",
  builtWith: ["Dialog", "Button"],
  description: "Pide confirmar antes de seguir. En lo peligroso el foco arranca en cancelar, para que un Enter apurado no borre nada.",
  code: `<ConfirmDialog open={asking} title="¿Eliminar el proyecto?" confirmLabel="Eliminar proyecto" danger onConfirm={remove} onCancel={cancel}>
  Se borran sus archivos. No se puede deshacer.
</ConfirmDialog>`,
  examples: [{ title: "Normal y peligrosa", Example: Example1 }],
} satisfies Entry;
