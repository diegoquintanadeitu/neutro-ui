import { Card, Grid, Loading, Skeleton, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={2}>
      <Loading>Cargando productos…</Loading>
      <Grid columns="sm" gap={4}>
        <Card as="div">
          <Skeleton />
        </Card>
        <Card as="div">
          <Skeleton />
        </Card>
      </Grid>
    </Stack>
  );
}

export default {
  name: "Skeleton",
  description: "Lugar que va a ocupar un contenido que está cargando. Es solo visual: acompañalo con Loading.",
  code: `<Skeleton lines={3} />`,
  examples: [
    { title: "Lista que carga", Example: Example1 },
  ],
} satisfies Entry;
