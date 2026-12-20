import { Timeline, TimelineItem } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Timeline label="Seguimiento del pedido 1042">
      <TimelineItem period="12 de marzo, 9:40">
        <p>
          <strong>En camino.</strong> Salió del centro de distribución.
        </p>
      </TimelineItem>
      <TimelineItem period="11 de marzo, 16:05">
        <p>
          <strong>Preparado.</strong> Lo retiró el correo.
        </p>
      </TimelineItem>
      <TimelineItem period="11 de marzo, 10:12">
        <p>
          <strong>Pago aprobado.</strong> Tarjeta terminada en 4821.
        </p>
      </TimelineItem>
    </Timeline>
  );
}

export default {
  name: "Timeline",
  also: ["TimelineItem"],
  description: "Etapas en orden, de la más reciente a la más antigua.",
  code: `<Timeline label="Seguimiento">
  <TimelineItem period="12 mar, 9:40"><p>En camino</p></TimelineItem>
  <TimelineItem period="11 mar, 16:05"><p>Preparado</p></TimelineItem>
</Timeline>`,
  examples: [
    { title: "Seguimiento de un pedido", Example: Example1 },
  ],
} satisfies Entry;
