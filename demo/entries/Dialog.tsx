import { useState } from "react";
import { Button, Dialog, Select, Stack, TextField } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Stack direction="row" gap={3}>
      <Button onClick={() => setOpen(true)}>Invitar a una persona</Button>
      <Dialog
        open={open}
        onClose={close}
        title="Invitar a una persona"
        actions={
          <>
            <Button onClick={close}>Cancelar</Button>
            <Button variant="primary" onClick={close}>
              Enviar invitación
            </Button>
          </>
        }
      >
        <TextField label="Mail" type="email" hint="Le va a llegar un enlace que vale por 7 días." />
        <Select label="Permiso" defaultValue="editar">
          <option value="ver">Puede ver</option>
          <option value="editar">Puede editar</option>
          <option value="admin">Administra el equipo</option>
        </Select>
      </Dialog>
    </Stack>
  );
}

export default {
  name: "Dialog",
  description: "Ventana modal. Encierra el foco, se cierra con Escape y lo devuelve a donde estaba. Para pedir una decisión está ConfirmDialog.",
  code: `<Dialog open={open} onClose={close} title="Invitar a una persona" actions={<Button variant="primary">Enviar invitación</Button>}>
  <TextField label="Mail" type="email" />
</Dialog>`,
  examples: [
    { title: "Formulario", Example: Example1 },
  ],
} satisfies Entry;
