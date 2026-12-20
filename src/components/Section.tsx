import { useId } from "react";
import type { ReactNode } from "react";
import { Heading } from "./Heading.js";
import type { HeadingLevel } from "./types.js";

/** Sección de página: su título la nombra, así aparece en la lista de regiones del lector de pantalla. */
export function Section({ id, title, lead, level = 2, children }: { id?: string; title: ReactNode; lead?: ReactNode; level?: HeadingLevel; children?: ReactNode }) {
  const titleId = useId();
  return (
    <section id={id} className="nu-section" aria-labelledby={titleId}>
      <Heading id={titleId} level={level} size="lg">
        {title}
      </Heading>
      {lead && <p className="nu-section-lead">{lead}</p>}
      {children}
    </section>
  );
}
