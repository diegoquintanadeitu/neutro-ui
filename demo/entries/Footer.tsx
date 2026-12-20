import { Footer, LinkButton } from "../../src";
import { InstagramIcon, WhatsAppIcon } from "../../src/icons";
import type { Entry } from "../entries";

function Example1() {
  return (
    <Footer
      brand="Tienda Ejemplo"
      description="Ropa y equipo para salir al aire libre."
      actions={
        <>
          <LinkButton href="https://www.instagram.com" external variant="ghost" iconOnly aria-label="Instagram (se abre en otra pestaña)">
            <InstagramIcon />
          </LinkButton>
          <LinkButton href="https://wa.me/" external variant="ghost" iconOnly aria-label="WhatsApp (se abre en otra pestaña)">
            <WhatsAppIcon />
          </LinkButton>
        </>
      }
      groups={[
        {
          title: "Comprar",
          links: [
            { href: "/productos", label: "Productos" },
            { href: "/envios", label: "Envíos y cambios" },
          ],
        },
        {
          title: "Empresa",
          links: [
            { href: "/nosotros", label: "Quiénes somos" },
            { href: "/contacto", label: "Contacto" },
          ],
        },
      ]}
      legal="© 2026 Tienda Ejemplo S. A. · Defensa del consumidor"
    />
  );
}

function Example2() {
  return <Footer brand="Estudio Ejemplo" legal="© 2026" />;
}

export default {
  name: "Footer",
  builtWith: ["Container", "Grid", "Stack", "Heading", "Link"],
  description: "Pie de página: marca, columnas de enlaces, redes y línea legal. Todo menos la marca es opcional.",
  code: `<Footer
  brand="Tienda Ejemplo"
  groups={[{ title: "Comprar", links: [{ href: "/productos", label: "Productos" }] }]}
  legal="© 2026 Tienda Ejemplo S. A."
/>`,
  examples: [
    { title: "Completo", Example: Example1 },
    { title: "Mínimo", Example: Example2 },
  ],
} satisfies Entry;
