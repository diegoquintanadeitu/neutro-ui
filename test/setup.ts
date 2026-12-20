import { beforeEach, vi } from "vitest";

// React avisa por consola lo que está mal armado (HTML inválido, claves repetidas, ids que no coinciden): acá es un error.
beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation((...args) => {
    throw new Error(`console.error: ${args.join(" ")}`);
  });
});

// jsdom no implementa <dialog>: lo mínimo para probar la lógica. El foco y el fondo reales los revisa ux-sim.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.setAttribute("open", "");
};
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.removeAttribute("open");
  this.dispatchEvent(new Event("close"));
};

// Igual con la Popover API: jsdom oculta lo que tiene `popover` pero no sabe mostrarlo.
HTMLElement.prototype.showPopover ??= function (this: HTMLElement) {
  this.style.display = "block";
};
HTMLElement.prototype.hidePopover ??= function (this: HTMLElement) {
  this.style.display = "";
};

// jsdom tampoco mide: no hay cambios de tamaño que avisar. Cada prueba que los necesite los dispara.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
