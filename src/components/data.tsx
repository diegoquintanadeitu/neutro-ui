import type { ReactNode } from "react";
import { VisuallyHidden } from "./VisuallyHidden.js";

export type TableProps = {
  label: string;
  head: ReactNode[];
  /** La última columna son acciones: queda angosta, a la derecha, y su título solo se lee. */
  rowActions?: boolean;
  children: ReactNode;
};

/** Tabla de datos. Si no entra se desplaza sola, también con el teclado; las filas van como `<tr>`. Un `<small>` en la celda es el dato secundario. */
export function Table({ label, head, rowActions, children }: TableProps) {
  return (
    <div className="nu-table" data-row-actions={rowActions ? "" : undefined} role="region" aria-label={label} tabIndex={0}>
      <table aria-label={label}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {rowActions && i === head.length - 1 ? <VisuallyHidden>{h}</VisuallyHidden> : h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** Bloque de código. Con líneas largas se desplaza, y recibe foco para poder recorrerlo con las flechas. */
export function CodeBlock({ label, children }: { label: string; children: string }) {
  return (
    <pre className="nu-code" role="region" aria-label={label} tabIndex={0}>
      <code>{children}</code>
    </pre>
  );
}
