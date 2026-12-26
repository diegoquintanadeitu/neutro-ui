import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { Button, Stack } from "../src";

/** Lo que entra una sola vez se pierde si no estabas mirando: el botón lo vuelve a montar y se ve de nuevo. */
export function Replay({ label, children }: { label: string; children: ReactNode }) {
  const [turn, setTurn] = useState(0);
  return (
    <Stack gap={4}>
      <Stack direction="row">
        <Button onClick={() => setTurn(turn + 1)}>{label}</Button>
      </Stack>
      <Fragment key={turn}>{children}</Fragment>
    </Stack>
  );
}
