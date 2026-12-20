import { Badge, Button, Table } from "../../src";
import type { Entry } from "../entries";

const INVOICES = [
  { id: "A-0233", date: "1 may 2026", total: "$ 26.500", status: "Pendiente", tone: "warn" },
  { id: "A-0232", date: "1 abr 2026", total: "$ 24.000", status: "Vencida", tone: "bad" },
  { id: "A-0231", date: "1 mar 2026", total: "$ 24.000", status: "Pagada", tone: "ok" },
] as const;

function Example1() {
  return (
    <Table label="Facturas" head={["Número", "Fecha", "Total", "Estado", "Acciones"]} rowActions>
      {INVOICES.map((i) => (
        <tr key={i.id}>
          <td>{i.id}</td>
          <td>{i.date}</td>
          <td>{i.total}</td>
          <td>
            <Badge tone={i.tone}>{i.status}</Badge>
          </td>
          <td>
            <Button size="sm" variant="ghost" aria-label={`Descargar factura ${i.id}`}>
              Descargar
            </Button>
          </td>
        </tr>
      ))}
    </Table>
  );
}

export default {
  name: "Table",
  description: "Datos en filas y columnas. Si no entra se desplaza sola, sin mover la página. Con rowActions la última columna queda para los botones.",
  code: `<Table label="Facturas" head={["Número", "Fecha", "Total", "Estado"]}>
  <tr><td>A-0231</td><td>1 mar 2026</td><td>$ 24.000</td><td>Pagada</td></tr>
</Table>`,
  examples: [
    { title: "Facturas", Example: Example1 },
  ],
} satisfies Entry;
