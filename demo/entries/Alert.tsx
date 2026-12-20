import { Alert, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack gap={4}>
      <Alert live="off" title="Mantenimiento programado">
        El domingo de 2 a 4 h no vas a poder descargar facturas.
      </Alert>
      <Alert live="off" tone="ok" title="Pedido confirmado">
        Te mandamos el detalle a ana@correo.com.
      </Alert>
      <Alert live="off" tone="warn" title="Tu plan vence en 3 días">
        Renovalo para no perder el acceso de tu equipo.
      </Alert>
      <Alert live="off" tone="bad" title="No pudimos cobrar tu tarjeta">
        Revisá los datos o probá con otro medio de pago.
      </Alert>
    </Stack>
  );
}

function Example2() {
  return (
    <Alert live="off" tone="ok">
      Cambios guardados.
    </Alert>
  );
}

export default {
  name: "Alert",
  description: "Mensaje destacado. Los errores interrumpen al lector de pantalla y el resto espera; con live='off' no se anuncia, para contenido fijo.",
  code: `<Alert tone="bad" title="No pudimos cobrar tu tarjeta">
  Revisá los datos o probá con otro medio de pago.
</Alert>`,
  examples: [
    { title: "Tonos", Example: Example1 },
    { title: "Sin título", Example: Example2 },
  ],
} satisfies Entry;
