import type { ReactNode } from "react";
import type { Tone } from "./types.js";

/**
 * Mensaje destacado. `live` define cómo se anuncia si aparece después de cargar la página:
 * `assertive` interrumpe (errores), `polite` espera (confirmaciones) y `off` no se anuncia (contenido fijo).
 */
export function Alert({ tone = "neutral", title, live = tone === "bad" ? "assertive" : "polite", children }: { tone?: Tone; title?: ReactNode; live?: "assertive" | "polite" | "off"; children?: ReactNode }) {
  const role = live === "assertive" ? "alert" : live === "polite" ? "status" : undefined;
  return (
    <div role={role} className="nu-alert" data-tone={tone}>
      {title && <p className="nu-alert-title">{title}</p>}
      {children && <div>{children}</div>}
    </div>
  );
}
