import { Card, Container } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Container>
      <Card as="div">Catálogo, panel o portada: usa todo el ancho de la página.</Card>
    </Container>
  );
}

function Example2() {
  return (
    <Container width="text">
      <Card as="div">Artículo, ayuda o términos: renglones de unas 65 letras, que se leen sin perderse.</Card>
    </Container>
  );
}

export default {
  name: "Container",
  description: "Centra el contenido y le pone un ancho máximo: el de la página o, con width='text', el de una lectura cómoda.",
  code: `<Container as="main" id="contenido" tabIndex={-1}>…</Container>`,
  examples: [
    { title: "Ancho de página", Example: Example1 },
    { title: "Ancho de lectura", Example: Example2 },
  ],
} satisfies Entry;
