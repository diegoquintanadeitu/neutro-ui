import type { ReactNode } from "react";

/** Aviso de carga: el texto se ve y se anuncia. Para un botón ocupado está `loading` en Button. */
export function Loading({ children = "Cargando…" }: { children?: ReactNode }) {
  return (
    <p role="status" className="nu-loading">
      <span className="nu-spinner" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Lista o pantalla sin datos: explica por qué está vacía y ofrece el próximo paso. */
export function EmptyState({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="nu-empty">
      <div>{children}</div>
      {action}
    </div>
  );
}
