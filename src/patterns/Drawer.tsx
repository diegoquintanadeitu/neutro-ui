import { Dialog } from "../components/Dialog.js";
import type { DialogProps } from "../components/Dialog.js";

export type DrawerProps = Omit<DialogProps, "size" | "role" | "side">;

/** Panel que entra desde el costado, para filtros, un carrito o un detalle sin perder la pantalla de atrás. */
export function Drawer(props: DrawerProps) {
  return <Dialog {...props} side />;
}
