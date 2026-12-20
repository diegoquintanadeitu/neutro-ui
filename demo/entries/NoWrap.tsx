import { NoWrap, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={3}>
      <p>
        La mochila urbana cuesta <NoWrap>$ 42.000</NoWrap> hasta el <NoWrap>30 de junio</NoWrap>. Después vuelve a su precio de lista, <NoWrap>$ 48.000</NoWrap>.
      </p>
      <p>
        Dudas con tu pedido: <NoWrap>11 5555 0142</NoWrap>, de lunes a viernes de <NoWrap>9 a 18 h</NoWrap>.
      </p>
    </Stack>
  );
}

export default {
  name: "NoWrap",
  description: "Mantiene un dato corto en un solo renglón: precios, fechas, teléfonos, números de factura. No es para textos largos, que no entrarían en el celular.",
  code: `<td><NoWrap>$ 26.500</NoWrap></td>`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
  ],
} satisfies Entry;
