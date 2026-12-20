import { useState } from "react";
import { ToggleGroup } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const [filter, setFilter] = useState("todos");
  return (
    <ToggleGroup
      label="Filtrar pedidos"
      options={[
        { value: "todos", label: "Todos (24)" },
        { value: "pendientes", label: "Pendientes (3)" },
        { value: "enviados", label: "Enviados (5)" },
        { value: "entregados", label: "Entregados (16)" },
      ]}
      value={filter}
      onChange={setFilter}
    />
  );
}

function Example2() {
  const [period, setPeriod] = useState("mes");
  return (
    <ToggleGroup
      label="Período de facturación"
      options={[
        { value: "mes", label: "Por mes" },
        { value: "anio", label: "Por año, 20% menos" },
      ]}
      value={period}
      onChange={setPeriod}
    />
  );
}

export default {
  name: "ToggleGroup",
  builtWith: ["Button"],
  description: "Filtros o vistas que se excluyen entre sí.",
  code: `<ToggleGroup
  label="Filtrar pedidos"
  options={[{ value: "todos", label: "Todos" }, { value: "pendientes", label: "Pendientes" }]}
  value={filter}
  onChange={setFilter}
/>`,
  examples: [
    { title: "Filtros", Example: Example1 },
    { title: "Elegir un período", Example: Example2 },
  ],
} satisfies Entry;
