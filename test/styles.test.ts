import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrast } from "./contrast";

const css = (path: string) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const tokens = Object.fromEntries([...css("src/styles/tokens.css").matchAll(/(--nu-[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
const components = css("src/styles/components.css");

// El contraste de los colores del sistema solo se puede medir en un navegador: lo controla ux-sim.
describe("estilos sin marca", () => {
  it("los componentes solo usan tokens que existen", () => {
    const used = [...new Set([...components.matchAll(/var\((--nu-[\w-]+)/g)].map((m) => m[1]))];
    expect(used.filter((t) => !(t in tokens))).toEqual([]);
  });

  it("los componentes no tienen colores ni tipografías a mano", () => {
    expect(components.match(/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/gi)).toBeNull();
    expect([...components.matchAll(/font-family:\s*([^;]+)/g)].filter((m) => !m[1].startsWith("var("))).toEqual([]);
  });

  it("los colores principales son los del sistema y las esquinas son rectas", () => {
    for (const name of ["bg", "text", "button-bg", "button-text", "primary", "link"]) expect(tokens[`--nu-${name}`]).toMatch(/^(Canvas|CanvasText|ButtonFace|ButtonText|LinkText)$/);
    expect(tokens["--nu-radius"]).toBe("0");
  });

  it("toda animación respeta a quien pidió menos movimiento", () => {
    const start = components.indexOf("@media (prefers-reduced-motion: no-preference)");
    expect(components.slice(0, start)).not.toMatch(/\b(transition|animation):/);
    expect(components.indexOf("@media", components.lastIndexOf("transition:"))).toBe(-1);
  });

  it.each([["claro", 0], ["oscuro", 1]] as const)("los estados cumplen 4.5:1 en %s", (_, index) => {
    const color = (t: string) => tokens[`--nu-${t}`].match(/#[0-9a-f]{6}/gi)![index];
    for (const [t, b] of [["ok", "ok-bg"], ["warn", "warn-bg"], ["bad", "bad-bg"], ["on-danger", "danger"]]) expect(contrast(color(t), color(b))).toBeGreaterThanOrEqual(4.5);
  });
});
