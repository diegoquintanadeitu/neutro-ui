import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BackBar, Footer, NavBar, SideNav } from "../src";
import { HomeIcon } from "../src/icons";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const groups = [{ title: "Secciones", items: [{ href: "#uno", label: "Uno" }, { href: "#dos", label: "Dos" }, { href: "#tres", label: "Tres" }] }];
/** Página con tres secciones; `tops` es dónde está cada una respecto de la pantalla. */
const place = (tops: number[]) =>
  ["uno", "dos", "tres"].forEach((id, i) => {
    document.getElementById(id)!.getBoundingClientRect = () => ({ top: tops[i] }) as DOMRect;
  });
const current = () => screen.getByRole("navigation").querySelector("[aria-current]")?.textContent;

describe("SideNav", () => {
  it("marca la primera arriba de todo, la que se lee al bajar y se corrige si cambia el contenido", () => {
    let resized = () => {};
    vi.stubGlobal("ResizeObserver", class { constructor(cb: () => void) { resized = cb; } observe() {} disconnect() {} });
    render(<><SideNav label="Guía" groups={groups} /><section id="uno" /><section id="dos" /><section id="tres" /></>);
    place([300, 900, 1500]);
    fireEvent.scroll(window);
    expect(current()).toBe("Uno");
    place([-600, 10, 700]);
    fireEvent.scroll(window);
    expect(current()).toBe("Dos");
    // El contenido cambió de alto y la página quedó arriba sin ningún scroll.
    place([300, 900, 1500]);
    act(() => resized());
    expect(current()).toBe("Uno");
  });

  it("con páginas distintas respeta `current` y lo anuncia como página", () => {
    render(<SideNav label="Mi cuenta" groups={[{ items: [{ href: "/a", label: "A" }, { href: "/b", label: "B", current: true }] }]} />);
    expect(screen.getByRole("link", { name: "B" }).getAttribute("aria-current")).toBe("page");
  });

  it("se abre y se cierra al elegir o con Escape, que devuelve el foco", async () => {
    render(<SideNav label="Guía" groups={groups} />);
    const button = screen.getByRole("button", { name: "Guía" });
    await userEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    act(() => screen.getByRole("link", { name: "Dos" }).focus());
    await userEvent.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
    await userEvent.click(button);
    await userEvent.click(screen.getByRole("link", { name: "Dos" }));
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });
});

it.each([
  ["SideNav", () => <SideNav label="Mi cuenta" groups={[{ items: [{ href: "/a", label: "A" }] }]} />, "Mi cuenta"],
  ["NavBar", () => <NavBar brand="Tienda" items={[{ href: "/a", label: "A" }]} />, "Menú"],
])("%s: tocar afuera cierra el desplegable", async (_, Nav, button) => {
  render(<><Nav /><p>Afuera</p></>);
  const toggle = screen.getByRole("button", { name: button });
  await userEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  await userEvent.click(screen.getByText("Afuera"));
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
});

describe("SideNav plegable", () => {
  it("al plegarse conserva el foco y el nombre de cada opción, y avisa la elección", async () => {
    const onCollapsedChange = vi.fn();
    const { container } = render(<SideNav label="Panel" collapsible onCollapsedChange={onCollapsedChange} groups={[{ items: [{ href: "/", label: "Inicio", icon: <HomeIcon />, current: true }] }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Plegar menú" }));
    expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
    expect(container.querySelector("nav")!.hasAttribute("data-collapsed")).toBe(true);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Desplegar menú" }));
    expect(screen.getByRole("link", { name: "Inicio" })).toBeTruthy();
    await userEvent.keyboard("{Enter}");
    expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  });

  it("puede empezar plegado", () => {
    render(<SideNav label="Panel" collapsible defaultCollapsed groups={[{ items: [{ href: "/", label: "Inicio" }] }]} />);
    expect(screen.getByRole("button", { name: "Desplegar menú" })).toBeTruthy();
  });
});

describe("Footer", () => {
  it("es el pie de la página, con sus columnas de enlaces", () => {
    render(<Footer brand="Marca" groups={[{ title: "Comprar", links: [{ href: "/p", label: "Productos" }, { href: "https://x.com", label: "Red", external: true }] }]} legal="© 2026" />);
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("heading", { name: "Comprar" })).toBeTruthy();
    expect(footer.getAllByRole("listitem")).toHaveLength(2);
    expect(footer.getByRole("link", { name: /^Red ?\(se abre en otra pestaña\)$/ })).toBeTruthy();
  });

  it("solo con la marca no deja columnas ni listas vacías", () => {
    render(<Footer brand="Marca" />);
    expect(screen.queryByRole("list")).toBeNull();
  });
});

it("NavBar sin opciones no muestra un menú vacío", () => {
  render(<NavBar brand="Marca" />);
  expect(screen.queryByRole("navigation")).toBeNull();
});

it("BackBar vuelve a donde se indica y es una región con nombre", () => {
  render(<BackBar href="/tienda" label="Volver a la tienda" message="Terminando la compra">Volver</BackBar>);
  const bar = within(screen.getByRole("navigation", { name: "Volver a la tienda" }));
  expect(bar.getByRole("link", { name: "Volver" }).getAttribute("href")).toBe("/tienda");
});
