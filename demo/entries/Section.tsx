import { Button, Section, Stack, TextField } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Section title="Novedades" lead="Un mail por mes con lanzamientos y descuentos." level={4}>
      <Stack gap={4} align="start">
        <TextField label="Tu mail" type="email" autoComplete="email" />
        <Button>Suscribirme</Button>
      </Stack>
    </Section>
  );
}

export default {
  name: "Section",
  description: "Sección de página. Su título la nombra y así aparece en la lista de regiones del lector de pantalla.",
  code: `<Section title="Novedades" lead="Un mail por mes, sin spam.">
  …
</Section>`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
  ],
} satisfies Entry;
