import { Badge, Button, Card, CardHeader, Grid, LinkButton, NoWrap, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Grid gap={4}>
      <Card aria-labelledby="order-1">
        <CardHeader
          id="order-1"
          level={4}
          title="Pedido 1042"
          meta={
            <>
              <Badge tone="warn">En camino</Badge> 11 de marzo
            </>
          }
        />
        <p>3 productos · <NoWrap>$ 48.200</NoWrap>. Llega el jueves 14, entre las 9 y las 18 h.</p>
        <Stack direction="row" gap={2}>
          <Button size="sm">Seguir envío</Button>
        </Stack>
      </Card>
      <Card aria-labelledby="order-2">
        <CardHeader
          id="order-2"
          level={4}
          title="Pedido 1017"
          meta={
            <>
              <Badge tone="ok">Entregado</Badge> 26 de febrero
            </>
          }
        />
        <p>1 producto · <NoWrap>$ 12.900</NoWrap>. Lo recibió Ana en la dirección de casa.</p>
        <Stack direction="row" gap={2}>
          <Button size="sm">Volver a comprar</Button>
        </Stack>
      </Card>
    </Grid>
  );
}

function Example2() {
  return (
    <Grid columns="sm" gap={4}>
      <Card aria-labelledby="plan-1">
        <CardHeader id="plan-1" level={4} title="Inicial" meta="Para empezar" />
        <p>
          <strong>Gratis</strong>
        </p>
        <p>1 proyecto y hasta 3 personas.</p>
        <LinkButton href="/planes">Empezar con Inicial</LinkButton>
      </Card>
      <Card aria-labelledby="plan-2">
        <CardHeader id="plan-2" level={4} title="Equipo" meta={<Badge tone="accent">Más elegido</Badge>} />
        <p>
          <strong>USD 12 por mes</strong>
        </p>
        <p>Proyectos sin límite y hasta 20 personas.</p>
        <LinkButton href="/planes" variant="primary">
          Probar Equipo
        </LinkButton>
      </Card>
    </Grid>
  );
}

export default {
  name: "Card",
  also: ["CardHeader"],
  description: "Agrupa contenido relacionado. CardHeader suma los datos secundarios y el título, con el nivel que corresponda. En una grilla, los títulos y los botones del pie de tarjetas vecinas quedan alineados.",
  code: `<Card aria-labelledby="pedido">
  <CardHeader id="pedido" title="Pedido 1042" meta={<Badge tone="warn">En camino</Badge>} />
  <p>Llega el jueves 14.</p>
</Card>`,
  examples: [
    { title: "Pedidos", Example: Example1 },
    { title: "Planes", Example: Example2 },
  ],
} satisfies Entry;
