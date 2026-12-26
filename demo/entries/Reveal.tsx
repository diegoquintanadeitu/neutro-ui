import { Card, Grid, Reveal, Stack } from "../../src";
import type { Entry } from "../entries";

function Directions() {
  return (
    <Stack gap={4}>
      <Reveal>
        <Card>Sube desde abajo.</Card>
      </Reveal>
      <Reveal from="start">
        <Card>Entra desde el costado.</Card>
      </Reveal>
      <Reveal from="near">
        <Card>Crece en el lugar.</Card>
      </Reveal>
    </Stack>
  );
}

function Group() {
  return (
    <Grid columns="sm">
      {["Elegís el plan", "Pagás una vez", "Te llega la clave"].map((step, i) => (
        <Reveal key={step} order={i}>
          <Card>{step}</Card>
        </Reveal>
      ))}
    </Grid>
  );
}

export default {
  name: "Reveal",
  description: "Su contenido entra la primera vez que se lo ve, al cargar o al bajar por la página. Con menos movimiento, sin JavaScript o al imprimir, está siempre a la vista.",
  code: `<Reveal>…</Reveal>
<Reveal from="start">…</Reveal>
<Reveal as="li" order={2}>…</Reveal>`,
  examples: [
    { title: "Desde dónde entra", Example: Directions },
    { title: "Un grupo, de a uno", Example: Group },
  ],
} satisfies Entry;
