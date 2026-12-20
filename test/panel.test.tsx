import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, Checkbox, ConfirmDialog, CopyField, Dialog, Heading, Icon, RadioGroup, Select, Stack, Table, TextArea, TextField, ToggleGroup } from "../src";
import { CheckIcon } from "../src/icons";

afterEach(cleanup);

describe("campos", () => {
  it.each([
    ["TextField", <TextField key="a" label="Dato" hint="Ayuda" error="Falta" required />],
    ["TextArea", <TextArea key="b" label="Dato" hint="Ayuda" error="Falta" required />],
    ["Select", <Select key="c" label="Dato" hint="Ayuda" error="Falta" required />],
    ["Checkbox", <Checkbox key="d" label="Dato" hint="Ayuda" error="Falta" required />],
  ])("%s une etiqueta, ayuda y error", (_, ui) => {
    render(ui);
    const control = screen.getByLabelText(/^Dato/) as HTMLInputElement;
    expect(control.required).toBe(true);
    expect(control.getAttribute("aria-invalid")).toBe("true");
    const described = control.getAttribute("aria-describedby")!.split(" ").map((id) => document.getElementById(id)?.textContent);
    expect(described).toEqual(["Ayuda", "Falta"]);
  });

  it("RadioGroup: un grupo con nombre, una sola opción y avisa el cambio", async () => {
    const onChange = vi.fn();
    render(<RadioGroup label="Acceso" options={[{ value: "a", label: "Todo" }, { value: "b", label: "Parte" }]} defaultValue="a" onChange={onChange} />);
    const group = screen.getByRole("group", { name: "Acceso" });
    await userEvent.click(within(group).getByRole("radio", { name: "Parte" }));
    expect(onChange).toHaveBeenCalledWith("b");
    expect((within(group).getByRole("radio", { name: "Todo" }) as HTMLInputElement).checked).toBe(false);
  });
});

describe("Dialog", () => {
  function Example({ onClose = () => {} }: { onClose?: () => void }) {
    const [open, setOpen] = useState(false);
    const close = () => {
      onClose();
      setOpen(false);
    };
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir</Button>
        <Dialog open={open} onClose={close} title="Agregar web">
          <TextField label="Dirección" />
        </Dialog>
      </>
    );
  }

  it("tiene nombre, enfoca el primer campo y empieza vacío cada vez", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(screen.getByRole("dialog", { name: "Agregar web" })).toBeTruthy();
    const input = screen.getByRole("textbox", { name: "Dirección" }) as HTMLInputElement;
    expect(document.activeElement).toBe(input);
    await userEvent.type(input, "algo");
    await userEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(screen.queryByRole("textbox")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
  });

  it("se cierra una sola vez con Escape y con un clic afuera, no adentro", async () => {
    const onClose = vi.fn();
    render(<Example onClose={onClose} />);
    const open = () => userEvent.click(screen.getByRole("button", { name: "Abrir" }));
    await open();
    const dialog = screen.getByRole("dialog");
    fireEvent.mouseDown(screen.getByRole("textbox"));
    expect(onClose).not.toHaveBeenCalled();
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(onClose).toHaveBeenCalledTimes(1);
    await open();
    fireEvent.mouseDown(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it.each([[true, "Cancelar"], [false, "Publicar"]])("ConfirmDialog con danger=%s arranca en %s", (danger, focused) => {
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog open title="¿Seguro?" confirmLabel="Publicar" danger={danger} onConfirm={onConfirm} onCancel={() => {}}>
        Detalle
      </ConfirmDialog>,
    );
    expect(screen.getByRole("alertdialog", { name: "¿Seguro?" })).toBeTruthy();
    expect(document.activeElement?.textContent).toBe(focused);
  });
});

describe("datos", () => {
  it("Table: región con nombre, recorrible con teclado y con encabezados de columna", () => {
    render(
      <Table label="Personas" head={["Nombre", "Rol"]}>
        <tr>
          <td>Ana</td>
          <td>Equipo</td>
        </tr>
      </Table>,
    );
    expect(screen.getByRole("region", { name: "Personas" }).tabIndex).toBe(0);
    expect(screen.getAllByRole("columnheader").map((h) => h.getAttribute("scope"))).toEqual(["col", "col"]);
  });

  it("CopyField copia y avisa; si el navegador no deja, selecciona el valor", async () => {
    const user = userEvent.setup();
    render(<CopyField label="Clave" value="abc" />);
    await user.click(screen.getByRole("button", { name: "Copiar" }));
    expect(await navigator.clipboard.readText()).toBe("abc");
    expect(screen.getByRole("status").textContent).toBe("Copiado");
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("no"));
    await user.click(screen.getByRole("button", { name: "Copiar" }));
    expect(screen.getByRole("status").textContent).toContain("Seleccionado");
  });

  it("ToggleGroup marca la opción elegida", async () => {
    const onChange = vi.fn();
    render(<ToggleGroup label="Filtro" value="a" onChange={onChange} options={[{ value: "a", label: "Todas" }, { value: "b", label: "Pagas" }]} />);
    expect(screen.getByRole("button", { name: "Todas" }).getAttribute("aria-pressed")).toBe("true");
    await userEvent.click(screen.getByRole("button", { name: "Pagas" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
});

describe("bases", () => {
  it("Heading separa el nivel del tamaño", () => {
    render(<Heading level={2} size="sm">Título</Heading>);
    expect(screen.getByRole("heading", { level: 2 }).dataset.size).toBe("sm");
  });

  it("un ícono es decorativo salvo que tenga label", () => {
    const { container } = render(<><CheckIcon /><Icon label="Listo"><path d="M0 0" /></Icon></>);
    expect(container.querySelector("svg")!.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("img", { name: "Listo" })).toBeTruthy();
  });

  it("Stack como lista sigue siendo una lista", () => {
    render(<Stack as="ul" aria-label="Redes"><li>Uno</li></Stack>);
    expect(screen.getByRole("list", { name: "Redes" }).getAttribute("role")).toBe("list");
  });
});

it("Table con rowActions: la columna de acciones conserva su título para quien la escucha", () => {
  render(<Table label="Webs" head={["Web", "Acciones"]} rowActions><tr><td>Uno</td><td><Button>Editar</Button></td></tr></Table>);
  expect(screen.getByRole("columnheader", { name: "Acciones" })).toBeTruthy();
});
