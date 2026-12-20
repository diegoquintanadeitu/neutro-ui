import { Menu, Stack } from "../../src";
import { BookIcon, ChevronLeftIcon, CloseIcon, DownloadIcon, LogOutIcon, MoreIcon, UserIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={3}>
      <Menu
        label="Mi cuenta"
        icon={<UserIcon />}
        items={[
          { label: "Pedidos", icon: <BookIcon />, href: "/pedidos" },
          { label: "Datos personales", icon: <UserIcon />, href: "/datos" },
          { label: "Salir", icon: <LogOutIcon />, onSelect: () => {} },
        ]}
      />
      <Menu
        label="Acciones del pedido 1042"
        icon={<MoreIcon />}
        iconOnly
        items={[
          { label: "Ver detalle", icon: <BookIcon />, href: "/pedidos/1042" },
          { label: "Descargar factura", icon: <DownloadIcon />, onSelect: () => {} },
          { label: "Devolver", icon: <ChevronLeftIcon />, disabled: true, onSelect: () => {} },
          { label: "Cancelar pedido", icon: <CloseIcon />, danger: true, onSelect: () => {} },
        ]}
      />
    </Stack>
  );
}

export default {
  name: "Menu",
  builtWith: ["Button", "Divider"],
  description: "Botón que abre una lista de acciones. Las que destruyen algo quedan separadas. Se recorre con las flechas, con una letra y se cierra con Escape.",
  code: `<Menu
  label="Acciones del pedido"
  icon={<MoreIcon />}
  iconOnly
  items={[
    { label: "Ver detalle", icon: <BookIcon />, href: "/pedidos/1042" },
    { label: "Cancelar pedido", icon: <CloseIcon />, danger: true, onSelect: cancel },
  ]}
/>`,
  examples: [
    { title: "Con texto y solo con ícono", Example: Example1 },
  ],
} satisfies Entry;
