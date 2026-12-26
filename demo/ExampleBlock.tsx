import type { MouseEvent, ReactNode } from "react";
import { Heading, Stack } from "../src";

/** Los enlaces de los ejemplos se ven y se tocan como los de verdad, pero no te sacan de donde estás leyendo. */
const stayHere = (e: MouseEvent<HTMLElement>) => {
  if ((e.target as Element).closest("a")) e.preventDefault();
};

/** Un ejemplo con su título. `leaves` es para el que muestra, justamente, cómo se pasa a otra página. */
export function ExampleBlock({ title, note, leaves, children }: { title: string; note?: ReactNode; leaves?: boolean; children: ReactNode }) {
  return (
    <Stack gap={3} onClick={leaves ? undefined : stayHere}>
      <Heading level={3} size="sm">
        {title}
      </Heading>
      {note && <p>{note}</p>}
      {children}
    </Stack>
  );
}
