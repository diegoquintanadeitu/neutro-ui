import { Link } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <p>
      ¿No encontrás tu pedido? Buscá la respuesta en el <Link href="/ayuda">centro de ayuda</Link>.
    </p>
  );
}

function Example2() {
  return (
    <p>
      Seguí el envío en el{" "}
      <Link href="https://www.correoargentino.com.ar" external>
        sitio del correo
      </Link>
      .
    </p>
  );
}

export default {
  name: "Link",
  description: "Enlace de texto, siempre subrayado. Con external abre otra pestaña y lo avisa al lector de pantalla.",
  code: `<Link href="/ayuda">centro de ayuda</Link>
<Link href="https://www.correoargentino.com.ar" external>sitio del correo</Link>`,
  examples: [
    { title: "Dentro del sitio", Example: Example1 },
    { title: "Hacia otro sitio", Example: Example2 },
  ],
} satisfies Entry;
