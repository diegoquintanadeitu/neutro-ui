/** Esquema de color: claro u oscuro. Sin elección guardada, sigue al sistema. */
export type Scheme = "light" | "dark";

export const SCHEME_KEY = "nu-scheme";
const DARK = "(prefers-color-scheme: dark)";
const isScheme = (v: unknown): v is Scheme => v === "light" || v === "dark";

/** El esquema que se ve ahora. */
export function currentScheme(): Scheme {
  const forced = document.documentElement.getAttribute("data-scheme");
  if (isScheme(forced)) return forced;
  return window.matchMedia?.(DARK).matches ? "dark" : "light";
}

/** Fuerza un esquema y lo recuerda para la próxima visita. */
export function applyScheme(scheme: Scheme) {
  document.documentElement.setAttribute("data-scheme", scheme);
  try {
    localStorage.setItem(SCHEME_KEY, scheme);
  } catch {
    // Sin localStorage vale solo para esta visita.
  }
}

/** Avisa cuando cambia el esquema, lo cambie quien lo cambie (un botón, otro código o el sistema). */
export function subscribeScheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-scheme"] });
  const media = window.matchMedia?.(DARK);
  media?.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media?.removeEventListener("change", onChange);
  };
}
