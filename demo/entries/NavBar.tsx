import { Button, NavBar } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <NavBar
      brand="Tienda Ejemplo"
      brandHref="#navbar"
      label="Tienda"
      items={[
        { href: "#navbar", label: "Productos", current: true },
        { href: "#card", label: "Mis pedidos" },
        { href: "#accordion", label: "Ayuda" },
      ]}
      actions={<Button>Ingresar</Button>}
    />
  );
}

export default {
  name: "NavBar",
  builtWith: ["Button", "Icon"],
  description: "Navegación principal. En pantallas chicas es un menú que se cierra al elegir una opción o con Escape.",
  code: `<NavBar
  brand="Tienda"
  items={[
    { href: "/", label: "Inicio", current: true },
    { href: "/productos", label: "Productos" },
  ]}
  actions={<Button size="sm">Ingresar</Button>}
/>`,
  examples: [
    { title: "Tienda", Example: Example1 },
  ],
} satisfies Entry;
