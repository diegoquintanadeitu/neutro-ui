import type { ReactNode } from "react";

/** Etapas en orden, de la más reciente a la más antigua. La primera lleva el punto relleno. */
export function Timeline({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <ol role="list" className="nu-timeline" aria-label={label}>
      {children}
    </ol>
  );
}

export function TimelineItem({ period, children }: { period: ReactNode; children?: ReactNode }) {
  return (
    <li className="nu-timeline-item">
      <p className="nu-timeline-period">{period}</p>
      {children}
    </li>
  );
}
