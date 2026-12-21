import { useEffect } from "react";
import type { MouseEvent } from "react";
import { CodeBlock, Footer, Heading, LinkButton, NavBar, SchemeToggle, Section, SidebarLayout, SideNav, SkipLink, Stack } from "../src";
import { GitHubIcon } from "../src/icons";

const REPO = "https://github.com/diegoquintanadeitu/neutro-ui";
import { entryId, GROUPS } from "./entries";
import { INTRO, Intro } from "./Intro";
import { Logo } from "./Logo";

/** Los enlaces de los ejemplos se ven y se tocan como los de verdad, pero no te sacan de donde estás leyendo. */
const stayHere = (e: MouseEvent<HTMLElement>) => {
  if ((e.target as Element).closest("a")) e.preventDefault();
};

/** El catálogo está hecho con la propia librería, sin CSS aparte. */
export function Catalog() {
  useEffect(() => {
    // El navegador busca el ancla antes de que React dibuje las fichas: se repite el salto al montar.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);
  return (
    <>
      <SkipLink />
      <NavBar
        sticky
        brand={
          <>
            <Logo />
            neutro-ui
          </>
        }
        items={[
          { href: "/", label: "Componentes", current: true },
          { href: "/ejemplo-web.html", label: "Ejemplo: web" },
          { href: "/ejemplo-panel.html", label: "Ejemplo: panel" },
        ]}
        actions={<SchemeToggle />}
      />
      <SidebarLayout sidebar={<SideNav label="Índice" groups={[INTRO, ...GROUPS.map((g) => ({ title: g.title, items: g.entries.map((e) => ({ href: `#${entryId(e.name)}`, label: e.name })) }))]} />}>
        <main id="contenido" tabIndex={-1}>
          <Intro />
          {GROUPS.flatMap((g) => g.entries).map(({ name, also, builtWith, description, code, examples }) => (
            <Section key={name} id={entryId(name)} title={name} lead={description}>
              <Stack gap={6}>
                {builtWith && (
                  <p>
                    Hecho con <code>{builtWith.join(", ")}</code>.
                  </p>
                )}
                {also && (
                  <p>
                    Incluye <code>{also.join(", ")}</code>.
                  </p>
                )}
                {examples.map(({ title, Example }) => (
                  <Stack key={title} gap={3} onClick={stayHere}>
                    <Heading level={3} size="sm">
                      {title}
                    </Heading>
                    <Example />
                  </Stack>
                ))}
                <CodeBlock label={`Código de ${name}`}>{code}</CodeBlock>
              </Stack>
            </Section>
          ))}
        </main>
      </SidebarLayout>
      <Footer
        brand={
          <>
            <Logo spaced />
            neutro-ui
          </>
        }
        description="Design system de React, accesible y sin marca."
        groups={[
          {
            title: "Ejemplos",
            links: [
              { href: "/ejemplo-web.html", label: "Una web" },
              { href: "/ejemplo-panel.html", label: "Un panel" },
            ],
          },
          {
            title: "Proyecto",
            links: [
              { href: REPO, label: "Código fuente", external: true },
              { href: `${REPO}/issues`, label: "Avisar un problema", external: true },
              { href: "https://www.npmjs.com/package/neutro-ui", label: "Paquete en npm", external: true },
            ],
          },
          { title: "Referencias", links: [{ href: "https://www.w3.org/TR/WCAG22/", label: "WCAG 2.2", external: true }] },
        ]}
        actions={
          <LinkButton href={REPO} external icon={<GitHubIcon />}>
            Código en GitHub
          </LinkButton>
        }
        legal="Licencia MIT"
      />
    </>
  );
}
