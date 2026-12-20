import type { ReactNode } from "react";
import { Container } from "../components/layout.js";

export type SidebarLayoutProps = {
  sidebar: ReactNode;
  children: ReactNode;
  /** `full` pega la navegación al borde de la pantalla, como en un panel o una aplicación. */
  width?: "page" | "full";
};

/** Dos columnas: navegación lateral y contenido. En pantallas chicas la navegación queda arriba. */
export function SidebarLayout({ sidebar, children, width }: SidebarLayoutProps) {
  return (
    <Container className="nu-sidebar-layout" width={width}>
      {sidebar}
      {children}
    </Container>
  );
}
