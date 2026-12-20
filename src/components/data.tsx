import type { ReactNode } from "react";

/** Tabla de datos. Si no entra se desplaza sola, también con el teclado; las filas van como `<tr>`. */
export function Table({ label, head, children }: { label: string; head: ReactNode[]; children: ReactNode }) {
  return (
    <div className="nu-table" role="region" aria-label={label} tabIndex={0}>
      <table aria-label={label}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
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
