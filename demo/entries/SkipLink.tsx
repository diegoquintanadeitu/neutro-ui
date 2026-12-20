import { useRef } from "react";
import { Button, SkipLink, Stack } from "../../src";
import type { Entry } from "../entries";

function Example1() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} style={{ position: "relative" }}>
      <SkipLink href="#contenido" />
      <Stack direction="row" justify="end">
        <Button onClick={() => box.current?.querySelector("a")?.focus()}>Mostrarlo</Button>
      </Stack>
    </div>
  );
}

export default {
  name: "SkipLink",
  description: "Primer elemento de la página: lleva directo al contenido. Está oculto hasta que recibe foco con el teclado.",
  code: `<SkipLink href="#contenido" />
…
<main id="contenido" tabIndex={-1}>`,
  examples: [
    { title: "Así se ve con foco", Example: Example1 },
  ],
} satisfies Entry;
