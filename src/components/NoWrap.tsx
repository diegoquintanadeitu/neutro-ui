import type { ReactNode } from "react";

/** Dato corto que no se parte en dos renglones: un precio, una fecha, un número de factura. */
export function NoWrap({ children }: { children: ReactNode }) {
  return <span className="nu-nowrap">{children}</span>;
}
