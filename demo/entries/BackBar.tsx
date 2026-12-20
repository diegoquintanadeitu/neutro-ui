import { BackBar } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <BackBar href="#backbar" label="Volver a la tienda" message="Estás terminando tu compra">
      Volver a la tienda
    </BackBar>
  );
}

function Example2() {
  return (
    <BackBar href="#backbar" label="Volver al editor">
      Volver al editor
    </BackBar>
  );
}

export default {
  name: "BackBar",
  builtWith: ["Link", "Icon"],
  description: "Franja arriba de todo para volver al sitio del que se vino. Sirve en una demo, una vista previa o el pago de una tienda. Las páginas de ejemplo la usan para volver acá.",
  code: `<BackBar href="/" message="Estás viendo una web de ejemplo">
  Volver a neutro-ui
</BackBar>`,
  examples: [
    { title: "Con aviso", Example: Example1 },
    { title: "Solo el enlace", Example: Example2 },
  ],
} satisfies Entry;
