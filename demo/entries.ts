import type { ComponentType } from "react";

/** Ficha de un componente en el catálogo. */
export type Entry = {
  name: string;
  /** Otros componentes que se documentan en la misma ficha. */
  also?: string[];
  /** En los compuestos: las piezas de la base con las que está hecho. */
  builtWith?: string[];
  description: string;
  code: string;
  /** Un grupo por tema, siempre en este orden: variantes, tamaños, estados y casos de uso. */
  examples: { title: string; Example: ComponentType }[];
};

// Cada archivo de entries/ es una ficha: entra sola al índice, en orden alfabético.
const modules = import.meta.glob<{ default: Entry }>("./entries/*.tsx", { eager: true });

export const ENTRIES = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.name.localeCompare(b.name, "es", { sensitivity: "base" }));

export const GROUPS = [
  { title: "Base", entries: ENTRIES.filter((e) => !e.builtWith) },
  { title: "Compuestos", entries: ENTRIES.filter((e) => e.builtWith) },
];

export const entryId = (name: string) => name.toLowerCase();
