import { useState } from "react";
import { Button, Stack, Stepper } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const [step, setStep] = useState(1);
  return (
    <Stack gap={4}>
      <Stepper label="Compra" steps={["Carrito", "Envío", "Pago", "Listo"]} current={step} />
      <Stack direction="row" gap={2}>
        <Button disabled={step === 0} onClick={() => setStep(step - 1)}>
          Volver
        </Button>
        <Button variant="primary" disabled={step === 3} onClick={() => setStep(step + 1)}>
          Continuar
        </Button>
      </Stack>
    </Stack>
  );
}

export default {
  name: "Stepper",
  builtWith: ["Icon", "VisuallyHidden"],
  description: "Avance en un proceso de varios pasos.",
  code: `<Stepper label="Compra" steps={["Carrito", "Envío", "Pago"]} current={1} />`,
  examples: [
    { title: "Compra", Example: Example1 },
  ],
} satisfies Entry;
