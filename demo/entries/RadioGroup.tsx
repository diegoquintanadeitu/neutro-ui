import { RadioGroup } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <RadioGroup
      label="¿Cómo lo querés recibir?"
      defaultValue="casa"
      options={[
        { value: "casa", label: "A domicilio, $ 3.500" },
        { value: "local", label: "Retiro en el local, gratis" },
        { value: "hoy", label: "En el día (solo en la ciudad)", disabled: true },
      ]}
    />
  );
}

function Example2() {
  return (
    <RadioGroup
      label="Medio de pago"
      required
      error="Elegí cómo querés pagar."
      options={[
        { value: "tarjeta", label: "Tarjeta de crédito o débito" },
        { value: "transferencia", label: "Transferencia, 10% menos" },
      ]}
    />
  );
}

export default {
  name: "RadioGroup",
  description: "Una opción entre pocas, todas a la vista. Con muchas conviene Select.",
  code: `<RadioGroup
  label="Entrega"
  options={[{ value: "casa", label: "A domicilio, $ 3.500" }, { value: "local", label: "Retiro en el local, gratis" }]}
  value={delivery}
  onChange={setDelivery}
/>`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
    { title: "Con error", Example: Example2 },
  ],
} satisfies Entry;
