import { Badge, Card, CardHeader, Grid } from "../../src";
import type { Entry } from "../entries";

const PRODUCTS = [
  { name: "Mochila urbana", price: "$ 42.000", tag: "Nuevo" },
  { name: "Botella térmica", price: "$ 18.500" },
  { name: "Campera impermeable", price: "$ 96.000", tag: "Últimas 3" },
  { name: "Gorra", price: "$ 11.900" },
];

function Example1() {
  return (
    <Grid as="ul" columns="sm" gap={4}>
      {PRODUCTS.map((p) => (
        <Card key={p.name} as="li">
          <CardHeader level={4} title={p.name} meta={p.tag && <Badge tone="accent">{p.tag}</Badge>} />
          <p>{p.price}</p>
        </Card>
      ))}
    </Grid>
  );
}

function Example2() {
  return (
    <Grid columns="sm" gap={3}>
      <Card as="div">
        Ventas de hoy <strong>$ 284.500</strong>
      </Card>
      <Card as="div">
        Pedidos por preparar <strong>7</strong>
      </Card>
      <Card as="div">
        Visitas <strong>1.320</strong>
      </Card>
    </Grid>
  );
}

export default {
  name: "Grid",
  description: "Grilla que se acomoda sola: entran las columnas que el espacio permita y en el celular queda una.",
  code: `<Grid columns="sm" gap={4}>
  <Card>…</Card>
  <Card>…</Card>
</Grid>`,
  examples: [
    { title: "Productos", Example: Example1 },
    { title: "Indicadores", Example: Example2 },
  ],
} satisfies Entry;
