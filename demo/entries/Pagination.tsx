import { useState } from "react";
import { Pagination } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const [page, setPage] = useState(5);
  return (
    <Pagination page={page} pages={12} onChange={setPage} />
  );
}

export default {
  name: "Pagination",
  builtWith: ["Button", "Icon"],
  description: "Recorre una lista larga de a páginas. Muestra la primera, la última y las cercanas a la actual.",
  code: `<Pagination page={page} pages={12} onChange={setPage} />`,
  examples: [
    { title: "Resultados de búsqueda", Example: Example1 },
  ],
} satisfies Entry;
