import type { ReactNode } from "react";

/** Botones de un mismo bloque: en fila y, en el celular, uno debajo del otro y a todo el ancho. */
export function ButtonGroup({ children }: { children: ReactNode }) {
  return <div className="nu-btn-group">{children}</div>;
}
