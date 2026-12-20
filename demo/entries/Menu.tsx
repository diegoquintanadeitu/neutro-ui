import { Menu, Stack } from "../../src";
import { DownloadIcon, MoreIcon, UserIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={3}>
      <Menu
        label="Mi cuenta"
        icon={<UserIcon />}
        items={[
          { label: "Pedidos", href: "#menu" },
          { label: "Datos personales", href: "#textfield" },
          { label: "Salir", onSelect: () => {} },
        ]}
      />
      <Menu
        label="Acciones del pedido 1042"
        icon={<MoreIcon />}
        iconOnly
        items={[
          { label: "Ver detalle", href: "#card" },
          { label: "Descargar factura", icon: <DownloadIcon />, onSelect: () => {} },
          { label: "Devolver", disabled: true, onSelect: () => {} },
          { label: "Cancelar pedido", danger: true, onSelect: () => {} },
        ]}
      />
    </Stack>
  );
}

export default {
  name: "Menu",
  builtWith: ["Button"],
  description: "Botón que abre una lista de acciones. Se recorre con las flechas, con una letra y se cierra con Escape.",
  code: `<Menu
  label="Acciones del pedido"
  icon={<MoreIcon />}
  iconOnly
  items={[
    { label: "Ver detalle", href: "/pedidos/1042" },
    { label: "Cancelar pedido", danger: true, onSelect: cancel },
  ]}
/>`,
  examples: [
    { title: "Con texto y solo con ícono", Example: Example1 },
  ],
} satisfies Entry;
