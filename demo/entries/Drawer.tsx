import { useState } from "react";
import { Button, Checkbox, Drawer, Slider, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Stack direction="row">
      <Button onClick={() => setOpen(true)}>Filtrar productos</Button>
      <Drawer
        open={open}
        onClose={close}
        title="Filtros"
        actions={
          <>
            <Button onClick={close}>Borrar</Button>
            <Button variant="primary" onClick={close}>
              Ver 24 productos
            </Button>
          </>
        }
      >
        <Checkbox label="Con envío gratis" />
        <Checkbox label="En oferta" />
        <Slider label="Precio máximo" min={5000} max={100000} step={5000} defaultValue={60000} format={(v) => `$ ${v.toLocaleString("es-AR")}`} />
      </Drawer>
    </Stack>
  );
}

export default {
  name: "Drawer",
  builtWith: ["Dialog"],
  description: "Panel que entra desde el costado: filtros, un carrito o un detalle, sin perder la pantalla de atrás.",
  code: `<Drawer open={open} onClose={close} title="Filtros" actions={<Button variant="primary">Ver 24 productos</Button>}>
  <Checkbox label="Con envío gratis" />
</Drawer>`,
  examples: [
    { title: "Filtros de una tienda", Example: Example1 },
  ],
} satisfies Entry;
