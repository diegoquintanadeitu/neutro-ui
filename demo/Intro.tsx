import { Badge, ButtonGroup, Card, CardHeader, CodeBlock, Grid, Link, LinkButton, PageHeader, Section, Stack, Table } from "../src";
import { ArrowRightIcon } from "../src/icons";
import { ENTRIES } from "./entries";

export const INTRO = {
  title: "Empezar",
  items: [
    { href: "#que-es", label: "Qué es" },
    { href: "#como-usarla", label: "Cómo usarla" },
    { href: "#estandares", label: "Estándares" },
    { href: "#animaciones", label: "Animaciones" },
  ],
};

const count = ENTRIES.reduce((n, e) => n + 1 + (e.also?.length ?? 0), 0);

const STANDARDS: [name: string, href: string, use: string][] = [
  ["WCAG 2.2, nivel AA", "https://www.w3.org/TR/WCAG22/", "Contraste, foco visible, uso con teclado, zoom al 400% y mensajes de error. Es la pauta que toman como base las leyes de accesibilidad de muchos países."],
  ["WAI-ARIA y sus patrones (APG)", "https://www.w3.org/WAI/ARIA/apg/", "Cómo se comportan menús, pestañas, ventanas y sugerencias, y qué anuncia el lector de pantalla."],
  ["HTML nativo primero", "https://html.spec.whatwg.org/", "Ventanas, listas y campos usan los elementos del navegador: en el teléfono abren los controles que la persona ya conoce."],
  ["Preferencias del sistema", "https://www.w3.org/TR/mediaqueries-5/", "Claro u oscuro, menos movimiento y alto contraste, según lo que cada persona configuró en su equipo."],
];

export function Intro() {
  return (
    <>
      <PageHeader
        eyebrow="Design system de React · público y gratuito"
        title="Las piezas para construir cualquier web, ya resueltas y probadas"
        lead={`neutro-ui trae ${count} componentes accesibles: botones, formularios, menús, tablas, avisos y páginas enteras. Vos ponés el contenido y la lógica de tu producto.`}
      />
      <ButtonGroup>
        <LinkButton href="#como-usarla" variant="primary" iconEnd={<ArrowRightIcon />}>
          Cómo usarla
        </LinkButton>
        <LinkButton href="/ejemplo-web.html">Ver una web de ejemplo</LinkButton>
        <LinkButton href="/ejemplo-panel.html">Ver un panel de ejemplo</LinkButton>
      </ButtonGroup>

      <Section id="que-es" title="Qué es y para qué sirve" lead="Lo difícil de una interfaz no es dibujar un botón: es que funcione con teclado, con lector de pantalla, en el celular, en oscuro y cuando algo falla. Eso ya viene hecho.">
        <Stack gap={5}>
          <Grid gap={4}>
            <Card aria-labelledby="que-1">
              <CardHeader id="que-1" title="Para empezar rápido" />
              <p>Sitios, tiendas, paneles de administración y aplicaciones, sin rehacer las mismas piezas en cada proyecto.</p>
            </Card>
            <Card aria-labelledby="que-2">
              <CardHeader id="que-2" title="Para mantener un solo lugar" />
              <p>Una mejora o un arreglo se hace acá y llega a todos tus productos al actualizar el paquete.</p>
            </Card>
            <Card aria-labelledby="que-3">
              <CardHeader id="que-3" title="Para darle tu identidad" />
              <p>Viene con el aspecto neutro que ves en esta página. Con unas pocas variables de CSS toma los colores, la letra y las formas de tu marca.</p>
            </Card>
          </Grid>
          <Card aria-labelledby="que-4">
            <CardHeader id="que-4" title="Es pública: usala donde quieras" meta={<Badge tone="ok">Licencia MIT</Badge>} />
            <p>Podés usarla gratis en proyectos personales, de clientes o comerciales, y también copiarla y modificarla. Solo hay que conservar el aviso de licencia en el código.</p>
          </Card>
        </Stack>
      </Section>

      <Section id="como-usarla" title="Cómo usarla" lead="Necesitás un proyecto con React 19. Los estilos vienen incluidos: con una línea, tu web se ve como este catálogo.">
        <Stack gap={5}>
          <CodeBlock label="Comando para instalarla">npm install neutro-ui</CodeBlock>
          <CodeBlock label="Primer uso">{`import { Button, Stack, TextField } from "neutro-ui";
import "neutro-ui/styles.css";

export function Newsletter() {
  return (
    <form className="nu-root">
      <Stack gap={4} align="start">
        <TextField label="Mail" type="email" autoComplete="email" required />
        <Button type="submit" variant="primary">Suscribirme</Button>
      </Stack>
    </form>
  );
}`}</CodeBlock>
          <p>
            La clase <code>nu-root</code> aplica la letra y los colores de base; lo habitual es ponerla en el <code>body</code>. Para darle tu identidad, cambiá las variables:
          </p>
          <CodeBlock label="Identidad propia">{`:root {
  --nu-primary: light-dark(#7a1fa2, #d9a5f0); /* claro, oscuro */
  --nu-on-primary: light-dark(#ffffff, #2a0a38);
  --nu-font-body: "Mi Fuente", system-ui, sans-serif;
  --nu-radius: 8px;
}`}</CodeBlock>
        </Stack>
      </Section>

      <Section id="estandares" title="Bajo qué estándares está hecha" lead="Se diseñó siguiendo estas normas, y cada cambio se prueba contra ellas antes de publicarse.">
        <Stack gap={5}>
          <Table label="Estándares" head={["Estándar", "Qué aporta"]}>
            {STANDARDS.map(([name, href, use]) => (
              <tr key={name}>
                <td>
                  <Link href={href} external>
                    {name}
                  </Link>
                </td>
                <td>{use}</td>
              </tr>
            ))}
          </Table>
          <p>
            <strong>Cómo se prueba:</strong> tests de comportamiento de cada componente, reglas de accesibilidad sobre el código y una auditoría en un navegador real, en claro y oscuro, en celular y escritorio, que recorre las páginas con el teclado y revisa menús, ventanas y errores abiertos.
          </p>
          <p>
            <strong>Qué no promete:</strong> usarla no certifica tu web. Los textos, el orden del contenido y la prueba con un lector de pantalla real dependen de cada producto.
          </p>
        </Stack>
      </Section>
    </>
  );
}
