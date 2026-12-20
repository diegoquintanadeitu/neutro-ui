import { renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useFloating } from "../src/components/floating";

const box = (top: number, height: number) => () => ({ top, bottom: top + height, height, left: 100, right: 300, width: 200 }) as DOMRect;

it.each([
  ["abajo si entra", 100, 200, 144],
  ["arriba si abajo no entra", 600, 300, 296],
  ["corrido para verse entero si no entra en ninguno", 380, 500, 260],
])("lo que flota va %s", (_, anchorTop, height, top) => {
  window.innerHeight = 768;
  const anchor = document.createElement("button");
  const popup = document.createElement("div");
  anchor.getBoundingClientRect = box(anchorTop, 40);
  popup.getBoundingClientRect = box(0, height);
  renderHook(() => useFloating(true, { current: anchor }, { current: popup }));
  expect(popup.style.top).toBe(`${top}px`);
});

it("si se achica estando arriba, sigue pegado al ancla y del mismo lado", () => {
  window.innerHeight = 768;
  let resize = () => {};
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: () => void) {
        resize = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  const anchor = document.createElement("div");
  const popup = document.createElement("ul");
  anchor.getBoundingClientRect = box(600, 40);
  popup.getBoundingClientRect = box(0, 300);
  renderHook(() => useFloating(true, { current: anchor }, { current: popup }));
  expect(popup.style.top).toBe("296px");
  popup.getBoundingClientRect = box(0, 50);
  resize();
  expect(popup.style.top).toBe("546px");
  vi.unstubAllGlobals();
});

it("se cierra si al desplazarse lo que lo abrió queda tapado por una barra fija", () => {
  window.innerHeight = 768;
  document.documentElement.style.scrollPaddingTop = "60px";
  const anchor = document.createElement("button");
  const popup = document.createElement("ul");
  anchor.getBoundingClientRect = box(300, 40);
  popup.getBoundingClientRect = box(0, 100);
  let closed = 0;
  renderHook(() => useFloating(true, { current: anchor }, { current: popup }, "start", () => closed++));
  window.dispatchEvent(new Event("scroll"));
  expect(closed).toBe(0);
  anchor.getBoundingClientRect = box(30, 40);
  window.dispatchEvent(new Event("scroll"));
  expect(closed).toBe(1);
  document.documentElement.style.scrollPaddingTop = "";
});
