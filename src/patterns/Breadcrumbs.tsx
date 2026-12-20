import type { ReactNode } from "react";
import { Link } from "../components/Link.js";

/** Dónde estoy dentro del sitio. El último elemento es la página actual y no lleva enlace. */
export function Breadcrumbs({ items, label = "Ubicación" }: { items: { label: ReactNode; href?: string }[]; label?: string }) {
  return (
    <nav aria-label={label} className="nu-breadcrumbs">
      <ol role="list">
        {items.map((item, i) => (
          <li key={i}>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
