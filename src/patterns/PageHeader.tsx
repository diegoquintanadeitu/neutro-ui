import type { ReactNode } from "react";
import { Heading } from "../components/Heading.js";

/** Encabezado de una pantalla: el único h1, una bajada y las acciones principales. */
export function PageHeader({ title, lead, eyebrow, actions }: { title: ReactNode; lead?: ReactNode; eyebrow?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="nu-page-header">
      <div>
        {eyebrow && <p className="nu-eyebrow">{eyebrow}</p>}
        <Heading level={1}>{title}</Heading>
        {lead && <p className="nu-lead">{lead}</p>}
      </div>
      {actions && <div className="nu-page-actions">{actions}</div>}
    </div>
  );
}
