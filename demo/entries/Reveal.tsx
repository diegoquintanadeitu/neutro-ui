import { Button, ButtonGroup, Card, CardHeader, Grid, Reveal, Stack } from "../../src";
import type { Entry } from "../entries";
import { Replay } from "../Replay";

function Directions() {
  return (
    <Replay label="Ver las tres entradas">
      <Grid columns="sm">
        <Reveal>
          <Card as="div">
            <CardHeader level={4} title="Desde abajo" />
            <p>Para secciones y tarjetas. Es la que viene por defecto.</p>
          </Card>
        </Reveal>
        <Reveal from="start">
          <Card as="div">
            <CardHeader level={4} title="Desde el costado" />
            <p>Para pasos, listas y líneas de tiempo.</p>
          </Card>
        </Reveal>
        <Reveal from="near">
          <Card as="div">
            <CardHeader level={4} title="En el lugar" />
            <p>Para fotos, logos y datos destacados.</p>
          </Card>
        </Reveal>
      </Grid>
    </Replay>
  );
}

const STEPS = [
  ["Elegís el plan", "Mensual o anual, sin permanencia."],
  ["Pagás una vez", "Con tarjeta o transferencia."],
  ["Te llega la clave", "Por mail, en menos de un minuto."],
];

function Group() {
  return (
    <Replay label="Ver el grupo">
      <Grid columns="sm">
        {STEPS.map(([title, text], i) => (
          <Reveal key={title} order={i}>
            <Card as="div">
              <CardHeader level={4} title={title} />
              <p>{text}</p>
            </Card>
          </Reveal>
        ))}
      </Grid>
    </Replay>
  );
}

function Cover() {
  return (
    <Replay label="Ver la portada">
      <Stack gap={4}>
        <Reveal as="p">Estudio de arquitectura · Mar del Plata</Reveal>
        <Reveal as="p" order={1}>
          <strong>Casas pensadas para vivirlas todo el año</strong>
        </Reveal>
        <Reveal order={2}>
          <ButtonGroup>
            <Button variant="primary">Pedir una visita</Button>
            <Button>Ver proyectos</Button>
          </ButtonGroup>
        </Reveal>
      </Stack>
    </Replay>
  );
}

export default {
  name: "Reveal",
  description: "Su contenido entra la primera vez que se lo ve, al cargar o al bajar por la página. Con menos movimiento, sin JavaScript o al imprimir, está siempre a la vista.",
  code: `<Reveal>…</Reveal>
<Reveal from="start">…</Reveal>
<Reveal from="near">…</Reveal>

{/* Un grupo: cada uno espera un poco más que el anterior */}
{steps.map((step, i) => (
  <Reveal key={step.id} order={i}>…</Reveal>
))}`,
  examples: [
    { title: "Desde dónde entra", Example: Directions },
    { title: "Un grupo, de a uno", Example: Group },
    { title: "La portada de una web", Example: Cover },
  ],
} satisfies Entry;
