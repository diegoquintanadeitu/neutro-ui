import { Card, SidebarLayout, SideNav } from "../../src";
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
                { href: "#sidenav", label: "Pedidos", current: true },
                { href: "#card", label: "Devoluciones" },
              ],
            },
            {
              title: "Cuenta",
              items: [
                { href: "#textfield", label: "Datos personales" },
                { href: "#radiogroup", label: "Medios de pago" },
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

export default {
  name: "SideNav",
  also: ["SidebarLayout"],
  builtWith: ["Container", "Button", "Icon"],
  description: "Navegación lateral. Si enlaza a secciones de la misma página marca sola la que se está leyendo. En pantallas chicas es una lista desplegable. SidebarLayout la pone al costado del contenido.",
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
  examples: [{ title: "Cuenta de una tienda", Example: Example1 }],
} satisfies Entry;
