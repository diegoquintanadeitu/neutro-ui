import { Checkbox, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={4}>
      <Checkbox label="Avisarme cuando cambie el estado del pedido" defaultChecked />
      <Checkbox label="Recibir ofertas por mail" hint="Como mucho una por semana." />
    </Stack>
  );
}

function Example2() {
  return (
    <Stack gap={4}>
      <Checkbox label="Acepto los términos y condiciones" required error="Aceptalos para crear la cuenta." />
      <Checkbox label="Exportar en Excel" hint="Disponible en el plan Equipo." disabled />
    </Stack>
  );
}

export default {
  name: "Checkbox",
  description: "Opción que se activa o no. Se toca en toda la etiqueta.",
  code: `<Checkbox label="Recibir ofertas por mail" hint="Como mucho una por semana." />`,
  examples: [
    { title: "Opciones", Example: Example1 },
    { title: "Estados", Example: Example2 },
  ],
} satisfies Entry;
