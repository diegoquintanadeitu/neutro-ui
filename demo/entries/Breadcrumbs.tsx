import { Breadcrumbs } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Breadcrumbs
      items={[
        { label: "Inicio", href: "#breadcrumbs" },
        { label: "Ropa", href: "#grid" },
        { label: "Camperas" },
      ]}
    />
  );
}

export default {
  name: "Breadcrumbs",
  builtWith: ["Link"],
  description: "Dónde estoy dentro del sitio y cómo volver. La página actual no lleva enlace.",
  code: `<Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Camperas" }]} />`,
  examples: [
    { title: "Tienda", Example: Example1 },
  ],
} satisfies Entry;
