import { Accordion } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <div>
      <Accordion id="envios" title="¿Cuánto tarda el envío?" level={4} defaultOpen>
        <p>Entre 2 y 5 días hábiles. Cuando sale, te mandamos el número de seguimiento por mail.</p>
      </Accordion>
      <Accordion id="cambios" title="¿Puedo cambiar un producto?" level={4}>
        <p>Sí, dentro de los 30 días, sin uso y con su etiqueta. El primer cambio es gratis.</p>
      </Accordion>
      <Accordion id="pagos" title="¿Qué medios de pago aceptan?" level={4}>
        <p>Tarjetas de crédito y débito, transferencia y efectivo en puntos de pago.</p>
      </Accordion>
    </div>
  );
}

export default {
  name: "Accordion",
  description: "Muestra u oculta contenido. El botón va dentro de un título y, si la dirección termina en #id, se abre solo.",
  code: `<Accordion id="envios" title="¿Cuánto tarda el envío?">
  <p>Entre 2 y 5 días hábiles.</p>
</Accordion>`,
  examples: [
    { title: "Preguntas frecuentes", Example: Example1 },
  ],
} satisfies Entry;
