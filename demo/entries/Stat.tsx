import { Card, Grid, Stat } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Grid columns="sm">
      <Card as="div">
        <Stat label="Ventas de hoy" value="$ 184.200" detail="12% más que ayer" />
      </Card>
      <Card as="div">
        <Stat label="Pedidos" value="37" detail="5 sin preparar" />
      </Card>
      <Card as="div">
        <Stat label="Visitas" value="1.204" />
      </Card>
    </Grid>
  );
}

export default {
  name: "Stat",
  description: "Un número importante y qué mide, para la pantalla de inicio de un panel. El detalle le da contexto.",
  code: `<Stat label="Pedidos" value="37" detail="5 sin preparar" />`,
  examples: [{ title: "Resumen de una tienda", Example: Example1 }],
} satisfies Entry;
