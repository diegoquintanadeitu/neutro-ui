import { SchemeToggle, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Stack direction="row" gap={3}>
      <SchemeToggle />
    </Stack>
  );
}

export default {
  name: "SchemeToggle",
  description: "Alterna entre claro y oscuro y recuerda la elección. Sin elección, la página sigue al sistema.",
  code: `<NavBar brand="Tienda" items={items} actions={<SchemeToggle />} />`,
  examples: [
    { title: "Caso de uso", Example: Example1 },
  ],
} satisfies Entry;
