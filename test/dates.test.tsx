import { act, cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Calendar, DatePicker, DateRangePicker, DateTimePicker } from "../src";
import { addDays, addMonths, parse } from "../src/components/dates";

afterEach(cleanup);
const focused = () => document.activeElement?.getAttribute("data-date");

describe("cuentas con fechas", () => {
  it("entiende lo que se escribe en el orden del idioma y rechaza lo que no existe", () => {
    for (const text of ["14/3/26", "14-03-2026", "14 03 2026", "14032026"]) expect(parse(text, "es-AR")).toBe("2026-03-14");
    expect(parse("3/14/2026", "en-US")).toBe("2026-03-14");
    for (const text of ["31/02/2026", "29/02/2026", "14/13/2026", "14/3", "hola", "00/01/2026", "14/3/226"]) expect(parse(text, "es-AR")).toBeNull();
    expect(parse("29/02/2028", "es-AR")).toBe("2028-02-29");
  });

  it("suma días y meses sin saltearse ninguno", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-28", 2)).toBe("2026-03-30"); // cambio de horario en Europa
    expect(addMonths("2026-01-31", 1)).toBe("2026-02-28");
    expect(addMonths("2028-01-31", 1)).toBe("2028-02-29");
    expect(addMonths("2026-01-15", -1)).toBe("2025-12-15");
  });
});

describe("Calendar", () => {
  it("se recorre con el teclado, cambia de mes y respeta los límites", async () => {
    render(<Calendar value="2026-03-12" onSelect={() => {}} min="2026-02-10" focusOnMount />);
    expect(focused()).toBe("2026-03-12");
    await userEvent.keyboard("{ArrowDown}{ArrowRight}");
    expect(focused()).toBe("2026-03-20");
    await userEvent.keyboard("{Home}");
    expect(focused()).toBe("2026-03-16"); // lunes
    await userEvent.keyboard("{PageUp}");
    expect(focused()).toBe("2026-02-16");
    expect(screen.getByRole("grid", { name: "febrero de 2026" })).toBeTruthy();
    await userEvent.keyboard("{PageUp}");
    expect(focused()).toBe("2026-02-10");
    expect((screen.getByRole("button", { name: "Mes anterior" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("ocupa lo mismo en todos los meses, sin anunciar las semanas vacías", () => {
    // Febrero de 2027 entra en cuatro semanas; agosto de 2026 necesita seis.
    for (const [value, weeks] of [["2027-02-10", 4], ["2026-08-10", 6]] as const) {
      const { container } = render(<Calendar value={value} onSelect={() => {}} />);
      expect(container.querySelectorAll("tbody tr")).toHaveLength(6);
      expect(screen.getAllByRole("row")).toHaveLength(weeks + 1);
      cleanup();
    }
  });

  it("un día no disponible se puede leer pero no elegir", async () => {
    const onSelect = vi.fn();
    render(<Calendar value="2026-03-12" onSelect={onSelect} isDisabled={(d) => d === "2026-03-13"} />);
    const day = screen.getByRole("button", { name: /viernes, 13 de marzo de 2026/ });
    expect(day.getAttribute("aria-disabled")).toBe("true");
    await userEvent.click(day);
    expect(onSelect).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /sábado, 14 de marzo/ }));
    expect(onSelect).toHaveBeenCalledWith("2026-03-14");
  });
});

describe("DatePicker", () => {
  it("escribir avisa el valor y al salir lo ordena; un error queda a la vista y vacía el valor", async () => {
    const onChange = vi.fn();
    const { container } = render(<DatePicker label="Entrega" name="entrega" min="2026-03-02" onChange={onChange} />);
    const input = screen.getByRole("textbox", { name: "Entrega" }) as HTMLInputElement;
    const sent = container.querySelector<HTMLInputElement>("[name=entrega]")!;
    await userEvent.type(input, "14/3/26");
    await userEvent.tab();
    expect(input.value).toBe("14/03/2026");
    expect(sent.value).toBe("2026-03-14");
    await userEvent.clear(input);
    await userEvent.type(input, "31/2/2026");
    await userEvent.tab();
    expect(input.value).toBe("31/2/2026");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(sent.value).toBe("");
    await userEvent.clear(input);
    await userEvent.type(input, "1/3/2026");
    await userEvent.tab();
    expect(screen.getByText("Elegí una fecha desde el 02/03/2026.")).toBeTruthy();
  });

  it("el calendario abre en la fecha, al elegir se cierra y el foco vuelve al botón", async () => {
    const onChange = vi.fn();
    render(<DatePicker label="Entrega" defaultValue="2026-03-12" onChange={onChange} />);
    const button = screen.getByRole("button", { name: "Elegir en el calendario" });
    await userEvent.click(button);
    expect(focused()).toBe("2026-03-12");
    await userEvent.keyboard("{ArrowRight}{Enter}");
    expect(onChange).toHaveBeenCalledWith("2026-03-13");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(button);
    await userEvent.click(button);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(button);
  });
});

it("el calendario sigue abierto si el clic en una flecha no la enfoca, como en Safari", async () => {
  render(<main tabIndex={-1}><DatePicker label="Entrega" defaultValue="2026-03-12" /></main>);
  await userEvent.click(screen.getByRole("button"));
  const dialog = screen.getByRole("dialog");
  // Lo que hace Safari: el foco va al contenedor enfocable más cercano.
  act(() => within(dialog).getByRole("button", { name: "Mes siguiente" }).parentElement!.closest<HTMLElement>("[tabindex]")!.focus());
  expect(screen.queryByRole("dialog")).toBeTruthy();
});

it("DateTimePicker avisa recién cuando están la fecha y la hora", async () => {
  const onChange = vi.fn();
  render(<DateTimePicker label="Publicar" onChange={onChange} />);
  const group = within(screen.getByRole("group", { name: "Publicar" }));
  await userEvent.type(group.getByRole("textbox", { name: "Fecha" }), "14/03/2026");
  expect(onChange).not.toHaveBeenCalled();
  await userEvent.type(group.getByLabelText("Hora"), "09:30");
  expect(onChange).toHaveBeenLastCalledWith("2026-03-14T09:30");
});

describe("DateRangePicker", () => {
  it("primero el comienzo, después el final; al revés los ordena", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker label="Estadía" defaultValue={{ start: "2026-03-01", end: "2026-03-05" }} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Elegir en el calendario" }));
    await userEvent.click(screen.getByRole("button", { name: /20 de marzo/ }));
    expect(onChange).toHaveBeenLastCalledWith({ start: "2026-03-20", end: "" });
    expect(screen.getByRole("dialog")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: /17 de marzo/ }));
    expect(onChange).toHaveBeenLastCalledWith({ start: "2026-03-17", end: "2026-03-20" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect((screen.getByRole("textbox", { name: "Hasta" }) as HTMLInputElement).value).toBe("20/03/2026");
  });

  it("escritas al revés, lo explica", () => {
    render(<DateRangePicker label="Estadía" defaultValue={{ start: "2026-03-20", end: "2026-03-10" }} />);
    expect(screen.getByText(/La fecha final tiene que ser igual o posterior/)).toBeTruthy();
    expect(screen.getByRole("textbox", { name: "Hasta" }).getAttribute("aria-invalid")).toBe("true");
  });
});
