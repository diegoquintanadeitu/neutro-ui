import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "../icons.js";
import { Button } from "./Button.js";
import { applyScheme, currentScheme, subscribeScheme } from "./scheme.js";
import type { Scheme } from "./scheme.js";

/** Funde los colores viejos con los nuevos, si el navegador sabe hacerlo y la persona no pidió menos movimiento. */
function withTransition(change: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
  document.startViewTransition(async () => {
    change();
    // React actualiza el ícono enseguida después: se espera para que entre en el mismo fundido.
    await new Promise((done) => setTimeout(done));
  });
}

/** Alterna entre claro y oscuro. El nombre del botón dice qué va a pasar al tocarlo. */
export function SchemeToggle({ labels = { light: "Cambiar a tema claro", dark: "Cambiar a tema oscuro" } }: { labels?: Record<Scheme, string> }) {
  const scheme = useSyncExternalStore<Scheme>(subscribeScheme, currentScheme, () => "light");
  const next: Scheme = scheme === "dark" ? "light" : "dark";
  return (
    <Button iconOnly aria-label={labels[next]} title={labels[next]} onClick={() => withTransition(() => applyScheme(next))}>
      {next === "light" ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
