import type { ReactNode } from "react";
import { Container } from "../components/layout.js";

/** Dos columnas: navegación lateral y contenido. En pantallas chicas la navegación queda arriba. */
export function SidebarLayout({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return (
    <Container className="nu-sidebar-layout">
      {sidebar}
      {children}
    </Container>
  );
}
