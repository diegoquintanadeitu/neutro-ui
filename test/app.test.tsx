import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import type { FormEvent } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Avatar, Breadcrumbs, Button, Combobox, Drawer, Menu, Pagination, Progress, Slider, Stepper, Switch, Tabs, ToastProvider, Tooltip, useToast } from "../src";
import type { ToastOptions } from "../src";
import { pageSlots } from "../src/patterns/Pagination";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Menu", () => {
  const setup = () => {
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    render(
      <Menu
        label="Acciones"
        items={[
          { label: "Editar", onSelect: onEdit },
          { label: "Mover", disabled: true, onSelect: vi.fn() },
          { label: "Duplicar", href: "/duplicar" },
          { label: "Eliminar", danger: true, onSelect: onDelete },
        ]}
      />,
    );
    return { button: screen.getByRole("button", { name: "Acciones" }), onEdit, onDelete };
  };

  it("se recorre con el teclado, salteando lo deshabilitado", async () => {
    const { button } = setup();
    button.focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(button.getAttribute("aria-expanded")).toBe("true");
    const focused = () => document.activeElement?.textContent;
    expect(focused()).toBe("Editar");
    await userEvent.keyboard("{ArrowDown}");
    expect(focused()).toBe("Duplicar");
    await userEvent.keyboard("{End}");
    expect(focused()).toBe("Eliminar");
    await userEvent.keyboard("{ArrowDown}");
    expect(focused()).toBe("Editar");
    await userEvent.keyboard("d");
    expect(focused()).toBe("Duplicar");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it("separa lo que destruye algo", async () => {
    const { button } = setup();
    await userEvent.click(button);
    expect(screen.getByRole("separator").nextElementSibling).toBe(screen.getByRole("menuitem", { name: "Eliminar" }));
  });

  it("al elegir se cierra y devuelve el foco antes de actuar; afuera también se cierra", async () => {
    const { button, onDelete } = setup();
    onDelete.mockImplementation(() => expect(document.activeElement).toBe(button));
    await userEvent.click(button);
    await userEvent.click(screen.getByRole("menuitem", { name: "Eliminar" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    await userEvent.click(button);
    await userEvent.click(document.body);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("Tabs", () => {
  it("una sola pestaña en el recorrido de Tab y flechas que dan la vuelta", async () => {
    render(<Tabs label="Detalle" items={["Uno", "Dos", "Tres"].map((l) => ({ id: l, label: l, content: <p>Texto {l}</p> }))} />);
    const [one, , three] = screen.getAllByRole("tab");
    expect(screen.getAllByRole("tab").map((t) => t.tabIndex)).toEqual([0, -1, -1]);
    one.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(three);
    expect(three.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel", { name: "Tres" }).textContent).toBe("Texto Tres");
  });
});

describe("Combobox", () => {
  const options = ["Córdoba", "Mendoza", "Neuquén"].map((l) => ({ value: l.toLowerCase(), label: l }));
  const setup = () => {
    const onChange = vi.fn();
    const onSubmit = vi.fn((e: FormEvent) => e.preventDefault());
    const { container } = render(
      <form onSubmit={onSubmit}>
        <Combobox label="Ciudad" name="city" options={options} onChange={onChange} />
        <button type="submit">Enviar</button>
      </form>,
    );
    return { input: screen.getByRole("combobox", { name: "Ciudad" }) as HTMLInputElement, onChange, onSubmit, hidden: container.querySelector<HTMLInputElement>("input[name=city]")! };
  };

  it("filtra sin acentos, elige con Enter sin enviar el formulario y manda el valor", async () => {
    const { input, onChange, onSubmit, hidden } = setup();
    await userEvent.type(input, "cord");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Córdoba"]);
    await userEvent.keyboard("{ArrowDown}");
    expect(document.getElementById(input.getAttribute("aria-activedescendant")!)?.textContent).toBe("Córdoba");
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith("córdoba");
    expect(input.value).toBe("Córdoba");
    expect(hidden.value).toBe("córdoba");
    expect(input.getAttribute("aria-expanded")).toBe("false");
  });

  it("un texto a medias vuelve a lo elegido, y sin coincidencias lo avisa", async () => {
    const { input } = setup();
    await userEvent.click(input);
    await userEvent.click(screen.getByRole("option", { name: "Mendoza" }));
    await userEvent.clear(input);
    await userEvent.type(input, "xyz");
    expect(screen.getByRole("status").textContent).toBe("Sin resultados");
    await userEvent.tab();
    expect(input.value).toBe("");
  });
});

describe("avisos", () => {
  function Trigger(options: ToastOptions) {
    const toast = useToast();
    return <Button onClick={() => toast(options)}>Mostrar</Button>;
  }
  const show = (options: ToastOptions) => {
    render(<ToastProvider><Trigger {...options} /></ToastProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Mostrar" }));
  };
  const pass = (ms: number) => act(() => void vi.advanceTimersByTime(ms));

  it("se va solo, pero no mientras se lo está leyendo", () => {
    vi.useFakeTimers();
    show({ message: "Guardado" });
    const item = screen.getByText("Guardado").closest("li")!;
    expect(item.parentElement!.getAttribute("aria-live")).toBe("polite");
    fireEvent.pointerEnter(item);
    pass(20000);
    expect(screen.queryByText("Guardado")).toBeTruthy();
    fireEvent.pointerLeave(item);
    pass(6000);
    expect(screen.queryByText("Guardado")).toBeNull();
  });

  it("al seguir después de una pausa, descuenta solo lo que faltaba", () => {
    vi.useFakeTimers();
    show({ message: "Copiado", duration: 6000 });
    const item = screen.getByText("Copiado").closest("li")!;
    pass(4000);
    fireEvent.pointerEnter(item);
    expect(item.hasAttribute("data-paused")).toBe(true);
    pass(10000);
    fireEvent.pointerLeave(item);
    pass(1900);
    expect(screen.queryByText("Copiado")).toBeTruthy();
    pass(200);
    expect(screen.queryByText("Copiado")).toBeNull();
  });

  it("los errores interrumpen y quedan; los que tienen acción también quedan", () => {
    vi.useFakeTimers();
    show({ tone: "bad", message: "Falló" });
    expect(screen.getByText("Falló").closest("ul")!.getAttribute("aria-live")).toBe("assertive");
    pass(60000);
    fireEvent.click(screen.getByRole("button", { name: "Cerrar aviso" }));
    expect(screen.queryByText("Falló")).toBeNull();
    cleanup();
    const onClick = vi.fn();
    show({ message: "Archivado", action: { label: "Deshacer", onClick } });
    pass(60000);
    fireEvent.click(screen.getByRole("button", { name: "Deshacer" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Archivado")).toBeNull();
  });
});

it("Tooltip describe al control y se cierra con Escape sin cerrar lo que lo contiene", async () => {
  const outer = vi.fn();
  render(
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions
    <div onKeyDown={outer}>
      <Tooltip text="Baja un CSV">
        <Button>Exportar</Button>
      </Tooltip>
    </div>,
  );
  const button = screen.getByRole("button", { name: "Exportar" });
  expect(document.getElementById(button.getAttribute("aria-describedby")!)?.textContent).toBe("Baja un CSV");
  await userEvent.tab();
  await userEvent.keyboard("{Escape}");
  expect(outer.mock.calls.some(([e]) => e.key === "Escape")).toBe(false);
});

it("Pagination ocupa siempre los mismos lugares, esté donde esté", () => {
  for (const slots of [7, 5]) {
    const sizes = Array.from({ length: 12 }, (_, i) => pageSlots(i + 1, 12, slots).length);
    expect(new Set(sizes)).toEqual(new Set([slots]));
  }
  expect(pageSlots(1, 12, 7)).toEqual([1, 2, 3, 4, 5, null, 12]);
  expect(pageSlots(7, 12, 7)).toEqual([1, null, 6, 7, 8, null, 12]);
  expect(pageSlots(12, 12, 7)).toEqual([1, null, 8, 9, 10, 11, 12]);
  expect(pageSlots(7, 12, 5)).toEqual([1, null, 7, null, 12]);
  expect(pageSlots(2, 4, 7)).toEqual([1, 2, 3, 4]);
});

it("Pagination marca la actual, resume las lejanas y frena en los extremos", async () => {
  const onChange = vi.fn();
  render(<Pagination page={5} pages={12} onChange={onChange} />);
  expect(within(screen.getByRole("navigation")).getAllByRole("button").map((b) => b.textContent)).toEqual(["", "1", "4", "5", "6", "12", ""]);
  expect(screen.getByRole("navigation").querySelectorAll("li")).toHaveLength(9);
  expect(screen.getByRole("button", { name: "Página 5" }).getAttribute("aria-current")).toBe("page");
  await userEvent.click(screen.getByRole("button", { name: "Página siguiente" }));
  expect(onChange).toHaveBeenCalledWith(6);
  cleanup();
  render(<Pagination page={1} pages={1} onChange={onChange} />);
  expect((screen.getByRole("button", { name: "Página anterior" }) as HTMLButtonElement).disabled).toBe(true);
});

it("Drawer es una ventana modal con nombre", () => {
  function Example() {
    const [open, setOpen] = useState(true);
    return <Drawer open={open} onClose={() => setOpen(false)} title="Filtros">Contenido</Drawer>;
  }
  render(<Example />);
  expect(screen.getByRole("dialog", { name: "Filtros" })).toBeTruthy();
});

it("Switch, Slider, Progress, Stepper, Breadcrumbs y Avatar dicen su estado", async () => {
  render(
    <>
      <Switch label="Visible" />
      <Slider label="Precio" min={0} max={10} defaultValue={4} format={(v) => `$ ${v}`} />
      <Progress label="Subiendo" value={2} max={8} />
      <Stepper steps={["Carrito", "Pago"]} current={1} />
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Ropa" }]} />
      <Avatar name="Ana Pérez" />
    </>,
  );
  const toggle = screen.getByRole("switch", { name: "Visible" }) as HTMLInputElement;
  await userEvent.click(toggle);
  expect(toggle.checked).toBe(true);
  const slider = screen.getByRole("slider", { name: "Precio" });
  fireEvent.change(slider, { target: { value: "7" } });
  expect(slider.getAttribute("aria-valuetext")).toBe("$ 7");
  expect((screen.getByRole("progressbar", { name: "Subiendo" }) as HTMLProgressElement).value).toBe(2);
  expect(screen.getByText("25%")).toBeTruthy();
  expect(screen.getByText("Pago").closest("li")!.getAttribute("aria-current")).toBe("step");
  expect(screen.getByText("Ropa").getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("img", { name: "Ana Pérez" }).textContent).toBe("AP");
});
