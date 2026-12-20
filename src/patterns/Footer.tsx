import type { ReactNode } from "react";
import { Heading } from "../components/Heading.js";
import { Container, Grid, Stack } from "../components/layout.js";
import { Link } from "../components/Link.js";

export type FooterProps = {
  brand: ReactNode;
  /** Una línea debajo de la marca. */
  description?: ReactNode;
  /** Columnas de enlaces. */
  groups?: { title: ReactNode; links: { href: string; label: ReactNode; external?: boolean }[] }[];
  /** Redes, selector de tema o idioma. */
  actions?: ReactNode;
  /** Última línea: derechos, datos fiscales. */
  legal?: ReactNode;
};

/** Pie de página: marca, columnas de enlaces, acciones y línea legal. Todo menos la marca es opcional. */
export function Footer({ brand, description, groups = [], actions, legal }: FooterProps) {
  return (
    <footer className="nu-footer">
      <Container>
        <Stack gap={7}>
          <Grid columns="sm" gap={6}>
            <Stack gap={3}>
              <Heading level={2} size="sm">
                {brand}
              </Heading>
              {description && <p>{description}</p>}
              {actions && (
                <Stack direction="row" gap={2}>
                  {actions}
                </Stack>
              )}
            </Stack>
            {groups.map((group, i) => (
              <Stack key={i} gap={1}>
                <Heading level={3} size="sm">
                  {group.title}
                </Heading>
                <Stack as="ul" gap={1}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} external={link.external}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </Stack>
              </Stack>
            ))}
          </Grid>
          {legal && <p className="nu-hint">{legal}</p>}
        </Stack>
      </Container>
    </footer>
  );
}
