import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { FormEvent } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Accordion, Alert, Badge, Button, Card, CardHeader, Link, LinkButton, NavBar, Reveal, SCHEME_KEY, SchemeToggle, Section, SkipLink, TagList, TextField, Timeline, TimelineItem } from "../src";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-scheme");
  window.history.replaceState(null, "", "/");
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(cleanup);

describe("Button", () => {
  it("no envía formularios salvo que se lo pidan", () => {
    render(<Button>Guardar</Button>);
    expect(screen.getByRole("button", { name: "Guardar" }).getAttribute("type")).toBe("button");
  });

  it("cargando: conserva el foco, avisa que está ocupado e ignora clics y envíos", async () => {
    const onClick = vi.fn();
    const onSubmit = vi.fn((e: FormEvent) => e.preventDefault());
    const ui = (loading: boolean) => (
      <form onSubmit={onSubmit}>
        <Button type="submit" loading={loading} loadingText="Guardando…" onClick={onClick}>
          Guardar
        </Button>
      </form>
    );
    const { rerender } = render(ui(false));
    await userEvent.click(screen.getByRole("button"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    rerender(ui(true));
    const button = screen.getByRole("button", { name: "Guardando…" });
    expect(document.activeElement).toBe(button);
    expect(button.getAttribute("aria-busy")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

describe("Link y LinkButton", () => {
  it.each([["Link", Link], ["LinkButton", LinkButton]])("%s externo: otra pestaña, rel seguro y aviso", (_, C) => {
    render(
      <C href="https://example.com" external rel="me">
        Perfil
      </C>,
    );
    const link = screen.getByRole("link", { name: /^Perfil ?\(se abre en otra pestaña\)$/ });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener me");
  });

  it("interno: sin target ni aviso", () => {
    render(<Link href="/x">Ir</Link>);
    expect(screen.getByRole("link", { name: "Ir" }).hasAttribute("target")).toBe(false);
  });
});

describe("Accordion", () => {
  it("abre y cierra con el teclado y conecta el botón con su panel", async () => {
    const onOpenChange = vi.fn();
    render(
      <Accordion title="Detalle" level={4} onOpenChange={onOpenChange}>
        <p>Contenido</p>
      </Accordion>,
    );
    const button = screen.getByRole("button", { name: "Detalle" });
    expect(screen.getByRole("heading", { level: 4, name: "Detalle" }).contains(button)).toBe(true);
    const panel = document.getElementById(button.getAttribute("aria-controls")!)!;
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(panel.hidden).toBe(true);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(panel.hidden).toBe(false);
    await userEvent.keyboard(" ");
    expect(panel.hidden).toBe(true);
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it("se abre desde #id en la dirección y después se puede cerrar", async () => {
    window.history.replaceState(null, "", "/#faq");
    render(
      <Accordion id="faq" title="FAQ">
        Respuesta
      </Accordion>,
    );
    const button = screen.getByRole("button", { name: "FAQ" });
    expect(button.getAttribute("aria-expanded")).toBe("true");
    await userEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  it("controlado: manda el valor de afuera", async () => {
    render(
      <Accordion title="Fijo" open={false}>
        x
      </Accordion>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("false");
  });
});

describe("TextField", () => {
  it("une etiqueta, ayuda y error con el campo", () => {
    render(<TextField label="Mail" required hint="Para responderte" error="Falta el mail" />);
    const input = screen.getByRole("textbox", { name: "Mail (obligatorio)" }) as HTMLInputElement;
    const described = input
      .getAttribute("aria-describedby")!
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent);
    expect(described).toEqual(["Para responderte", "Falta el mail"]);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.required).toBe(true);
  });

  it("sin ayuda ni error no deja referencias vacías", () => {
    render(<TextField label="Nombre" />);
    const input = screen.getByRole("textbox", { name: "Nombre" });
    expect(input.hasAttribute("aria-describedby")).toBe(false);
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });
});

describe("NavBar", () => {
  it("marca la página actual y Escape cierra el menú devolviendo el foco", async () => {
    render(
      <NavBar
        brand="Marca"
        items={[
          { href: "/a", label: "A", current: true },
          { href: "/b", label: "B" },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "A" }).getAttribute("aria-current")).toBe("page");
    const button = screen.getByRole("button", { name: "Menú" });
    await userEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    act(() => screen.getByRole("link", { name: "B" }).focus());
    await userEvent.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });
});

describe("SchemeToggle", () => {
  it("cambia el esquema, lo recuerda y su nombre dice lo que sigue", async () => {
    render(<SchemeToggle />);
    await userEvent.click(screen.getByRole("button", { name: "Cambiar a tema oscuro" }));
    expect(document.documentElement.dataset.scheme).toBe("dark");
    expect(localStorage.getItem(SCHEME_KEY)).toBe("dark");
    expect(await screen.findByRole("button", { name: "Cambiar a tema claro" })).toBeTruthy();
  });

  it("se puede renderizar en el servidor", () => {
    expect(renderToString(<SchemeToggle />)).toContain("Cambiar a tema oscuro");
  });
});

describe("Estructura", () => {
  it("Section y Card quedan nombradas por su título", () => {
    render(
      <Section title="Servicios" lead="Bajada">
        <Card aria-labelledby="c">
          <CardHeader id="c" title="Web" meta={<Badge tone="ok">Activo</Badge>} />
        </Card>
      </Section>,
    );
    expect(screen.getByRole("region", { name: "Servicios" })).toBeTruthy();
    expect(screen.getByRole("article", { name: "Web" })).toBeTruthy();
  });

  it("TagList y Timeline siguen siendo listas con nombre", () => {
    render(
      <>
        <TagList label="Tecnologías" items={["React", "Vite"]} />
        <Timeline label="Etapas">
          <TimelineItem period="2026">x</TimelineItem>
        </Timeline>
      </>,
    );
    expect(screen.getByRole("list", { name: "Tecnologías" }).children).toHaveLength(2);
    expect(screen.getByRole("list", { name: "Etapas" }).children).toHaveLength(1);
  });

  it("Alert: los errores interrumpen, el resto espera y lo fijo no se anuncia", () => {
    render(
      <>
        <Alert tone="bad">Falló</Alert>
        <Alert tone="ok">Listo</Alert>
        <Alert live="off">Fijo</Alert>
      </>,
    );
    expect(screen.getByRole("alert").textContent).toBe("Falló");
    expect(screen.getByRole("status").textContent).toBe("Listo");
    expect(screen.getByText("Fijo").closest("[role]")).toBeNull();
  });

  it("SkipLink apunta al contenido", () => {
    render(<SkipLink />);
    expect(screen.getByRole("link", { name: "Saltar al contenido" }).getAttribute("href")).toBe("#contenido");
  });
});

describe("Reveal", () => {
  /** Simula la posición del elemento y deja a mano el aviso de que apareció. */
  const setup = (top: number) => {
    let see: (isIntersecting: boolean) => void = () => {};
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        see = (isIntersecting) => callback([{ isIntersecting }]);
      }
      observe() {}
      disconnect() {}
    });
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);
    render(<Reveal as="section" aria-label="Precios">Desde $6.000</Reveal>);
    return { el: screen.getByRole("region", { name: "Precios" }), see: (v: boolean) => see(v) };
  };
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("lo que está más abajo espera a que se lo vea y no vuelve a esconderse", () => {
    const { el, see } = setup(5000);
    expect(el.hasAttribute("data-waiting")).toBe(true);
    see(false);
    expect(el.hasAttribute("data-waiting")).toBe(true);
    see(true);
    expect(el.hasAttribute("data-waiting")).toBe(false);
  });

  it("lo que ya está en pantalla no espera", () => {
    expect(setup(100).el.hasAttribute("data-waiting")).toBe(false);
  });

  it("desde el servidor sale a la vista, sin esperar a JavaScript", () => {
    expect(renderToString(<Reveal order={2}>Hola</Reveal>)).not.toContain("data-waiting");
  });
});
