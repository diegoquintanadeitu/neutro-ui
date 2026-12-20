import { LinkButton, Stack } from "../../src";
import { ArrowRightIcon, WhatsAppIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={3}>
      <LinkButton href="#linkbutton" variant="primary">
        Crear cuenta
      </LinkButton>
      <LinkButton href="#linkbutton">Ver planes</LinkButton>
      <LinkButton href="#linkbutton" variant="ghost">
        Ya tengo cuenta
      </LinkButton>
    </Stack>
  );
}

function Example2() {
  return (
    <Stack direction="row" gap={3}>
      <LinkButton href="#linkbutton" iconEnd={<ArrowRightIcon />}>
        Ver todos los productos
      </LinkButton>
      <LinkButton href="https://wa.me/" external icon={<WhatsAppIcon />}>
        Consultar por WhatsApp
      </LinkButton>
    </Stack>
  );
}

export default {
  name: "LinkButton",
  description: "Se ve como un botón pero navega: para el lector de pantalla sigue siendo un enlace.",
  code: `<LinkButton href="/registro" variant="primary" iconEnd={<ArrowRightIcon />}>Crear cuenta</LinkButton>`,
  examples: [
    { title: "Variantes", Example: Example1 },
    { title: "Con ícono", Example: Example2 },
  ],
} satisfies Entry;
