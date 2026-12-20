import { Card, SidebarLayout, SideNav } from "../../src";
import { HomeIcon, SettingsIcon, UsersIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <SidebarLayout
      sidebar={
        <SideNav
          label="Mi cuenta"
          groups={[
            {
              title: "Compras",
              items: [
                { href: "/pedidos", label: "Pedidos", current: true },
                { href: "/devoluciones", label: "Devoluciones" },
              ],
            },
            {
              title: "Cuenta",
              items: [
                { href: "/datos", label: "Datos personales" },
                { href: "/pagos", label: "Medios de pago" },
              ],
            },
          ]}
        />
      }
    >
      <Card as="div">Acá va la página elegida. El índice de este catálogo es el mismo componente.</Card>
    </SidebarLayout>
  );
}

function Example2() {
  return (
    <SideNav
      label="Panel"
      collapsible
      groups={[
        {
          items: [
            { href: "/inicio", label: "Inicio", icon: <HomeIcon />, current: true },
            { href: "/personas", label: "Personas", icon: <UsersIcon /> },
            { href: "/ajustes", label: "Ajustes", icon: <SettingsIcon /> },
          ],
        },
      ]}
    />
  );
}

export default {
  name: "SideNav",
  also: ["SidebarLayout"],
  builtWith: ["Container", "Button", "Tooltip", "Icon"],
  description: "Navegación lateral. Si enlaza a secciones de la misma página marca sola la que se está leyendo. En pantallas chicas es una lista desplegable. Con collapsible se pliega y deja solo los íconos. SidebarLayout la pone al costado del contenido y, con width=\"full\", pegada al borde, como en el ejemplo de panel.",
  code: `<SidebarLayout
  sidebar={
    <SideNav
      label="Mi cuenta"
      groups={[{ title: "Compras", items: [{ href: "/pedidos", label: "Pedidos", current: true }] }]}
    />
  }
>
  <main id="contenido">…</main>
</SidebarLayout>`,
  examples: [{ title: "Cuenta de una tienda", Example: Example1 }, { title: "Plegable, con íconos", Example: Example2 }],
} satisfies Entry;
