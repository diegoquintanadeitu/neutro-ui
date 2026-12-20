import { Button, ButtonGroup, LinkButton } from "../../src";
import { ArrowRightIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <ButtonGroup>
      <LinkButton href="#buttongroup" variant="primary" iconEnd={<ArrowRightIcon />}>
        Pedir presupuesto
      </LinkButton>
      <LinkButton href="#buttongroup">Ver trabajos</LinkButton>
    </ButtonGroup>
  );
}

function Example2() {
  return (
    <ButtonGroup>
      <Button variant="primary">Guardar cambios</Button>
      <Button>Guardar borrador</Button>
      <Button variant="ghost">Descartar</Button>
    </ButtonGroup>
  );
}

export default {
  name: "ButtonGroup",
  description: "Las acciones de un mismo bloque. Van en fila y, en el celular, una debajo de la otra y a todo el ancho, fáciles de tocar.",
  code: `<ButtonGroup>
  <Button variant="primary">Guardar cambios</Button>
  <Button>Guardar borrador</Button>
</ButtonGroup>`,
  examples: [
    { title: "Portada de una web", Example: Example1 },
    { title: "Pie de un formulario", Example: Example2 },
  ],
} satisfies Entry;
