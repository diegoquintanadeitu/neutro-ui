import { cleanup, render, screen, within } from "@testing-library/react";
import { readdirSync, readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import * as library from "../src";
import { Catalog } from "../demo/Catalog";
import { ENTRIES as ALL } from "../demo/entries";
import type { Entry } from "../demo/entries";

const ENTRIES: Entry[] = ALL;
afterEach(cleanup);

describe("catálogo", () => {
  it("cada componente publicado tiene su ficha, y cada ficha existe", () => {
    const components = Object.keys(library).filter((name) => /^[A-Z][a-z]/.test(name));
    expect(ENTRIES.flatMap((e) => [e.name, ...(e.also ?? [])]).sort()).toEqual(components.sort());
  });

  it("los compuestos salen de src/patterns y solo usan piezas publicadas", () => {
    const files = readdirSync("src/patterns").map((f) => f.replace(".tsx", ""));
    const composed = ENTRIES.filter((e) => e.builtWith);
    expect(composed.flatMap((e) => [e.name, ...(e.also ?? [])]).sort()).toEqual(files.sort());
    expect(composed.flatMap((e) => e.builtWith!).filter((name) => !(name in library))).toEqual([]);
    // La base no depende de los compuestos: si no, se arma un enredo que no se puede probar por partes.
    for (const f of readdirSync("src/components")) expect(readFileSync(`src/components/${f}`, "utf8")).not.toContain("/patterns/");
  });

  it("el índice agrupa en base y compuestos, cada uno en orden alfabético, y lleva a cada ficha", async () => {
    render(
      <library.ToastProvider>
        <Catalog />
      </library.ToastProvider>,
    );
    const index = screen.getByRole("navigation", { name: "Índice" });
    for (const title of ["Base", "Compuestos"]) {
      const names = within(within(index).getByRole("list", { name: title })).getAllByRole("link").map((l) => l.textContent!);
      expect(names).toEqual([...names].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())));
    }
    const links = within(index).getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(ENTRIES.length);
    for (const link of links) expect(document.querySelector(link.getAttribute("href")!)).toBeTruthy();
  });
});
