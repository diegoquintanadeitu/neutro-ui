import { CodeBlock } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <CodeBlock label="Instalación">npm install neutro-ui</CodeBlock>
  );
}

function Example2() {
  return (
    <CodeBlock label="Pedido a la API">{`curl https://api.ejemplo.com/v1/pedidos \\
  -H "Authorization: Bearer $TOKEN" \\
  -d estado=enviado`}</CodeBlock>
  );
}

export default {
  name: "CodeBlock",
  description: "Código o comandos. Con líneas largas se desplaza, también con el teclado.",
  code: `<CodeBlock label="Instalación">npm install neutro-ui</CodeBlock>`,
  examples: [
    { title: "Un comando", Example: Example1 },
    { title: "Varias líneas", Example: Example2 },
  ],
} satisfies Entry;
