import { Accordion, BackBar, Badge, ButtonGroup, Card, CardHeader, Container, Footer, Grid, LinkButton, NavBar, PageHeader, SchemeToggle, Section, SkipLink, Stack, TagList, Timeline, TimelineItem } from "../../src";
import { ArrowRightIcon, BookIcon, CheckIcon, GitHubIcon, LinkedInIcon, MailIcon, SchoolIcon } from "../../src/icons";
import { mount } from "./mount";

const BENEFITS = ["Diseño a medida", "Rápida en el celular", "Fácil de actualizar"];

mount(
  <>
    <SkipLink />
      <BackBar href="/" label="Volver al catálogo" message="Estás viendo una web de ejemplo">
        Volver a neutro-ui
      </BackBar>
      <NavBar
        sticky
        brand="Estudio Ejemplo"
        brandHref="/"
        items={[
          { href: "#trayectoria", label: "Trayectoria" },
          { href: "#servicios", label: "Servicios" },
          { href: "#formacion", label: "Formación" },
          { href: "#contacto", label: "Contacto" },
        ]}
        actions={<SchemeToggle />}
      />
    <Container as="main" id="contenido" tabIndex={-1}>
      <PageHeader eyebrow="Desarrollo web · Buenos Aires" title="Webs que se entienden y funcionan para todas las personas" lead="Diseño y programo sitios y aplicaciones, de la primera idea a la publicación." />
      <Stack gap={6}>
        <ButtonGroup>
          <LinkButton href="#contacto" variant="primary" size="lg">
            Pedir presupuesto
          </LinkButton>
          <LinkButton href="#servicios" variant="ghost" iconEnd={<ArrowRightIcon />}>
            Ver servicios
          </LinkButton>
        </ButtonGroup>
        <TagList label="Tecnologías" items={["React", "TypeScript", "Node.js", "PostgreSQL"]} />
        <Stack as="ul" direction="row" gap={5} aria-label="Redes">
          <li>
            <LinkButton href="https://github.com" external variant="ghost" icon={<GitHubIcon />}>
              GitHub
            </LinkButton>
          </li>
          <li>
            <LinkButton href="https://www.linkedin.com" external variant="ghost" icon={<LinkedInIcon />}>
              LinkedIn
            </LinkButton>
          </li>
        </Stack>
      </Stack>

      <Section id="trayectoria" title="Trayectoria" lead="Trabajos y proyectos, del más reciente al primero.">
        <Timeline label="Trayectoria">
          <TimelineItem period="2026">
            <Card aria-labelledby="t1">
              <CardHeader id="t1" title="Plataforma de turnos" meta={<><Badge tone="ok">En producción</Badge> Proyecto propio</>} />
              <p>Reservas y recordatorios para consultorios.</p>
              <Accordion title="Qué hice" level={4}>
                <p>Diseño, desarrollo y puesta en marcha.</p>
              </Accordion>
            </Card>
          </TimelineItem>
          <TimelineItem period="2024">
            <Card aria-labelledby="t2">
              <CardHeader id="t2" title="Desarrollo en una fintech" meta="Equipo de pagos" />
              <p>Componentes compartidos por cuatro productos.</p>
            </Card>
          </TimelineItem>
        </Timeline>
      </Section>

      <Section id="servicios" title="Servicios">
        <Grid columns="lg" gap={5}>
          {["Web a medida", "Mantenimiento"].map((name, i) => (
            <Card key={name} aria-labelledby={`s${i}`}>
              <CardHeader id={`s${i}`} title={name} />
              <p>Todo el proceso, con una sola persona de contacto.</p>
              <Stack as="ul" gap={2}>
                {BENEFITS.map((b) => (
                  <li key={b}>
                    <Stack direction="row" gap={2}>
                      <CheckIcon /> {b}
                    </Stack>
                  </li>
                ))}
              </Stack>
              <LinkButton href="#contacto">Consultar por {name.toLowerCase()}</LinkButton>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section id="formacion" title="Formación">
        <Grid gap={5}>
          <Card aria-labelledby="f1">
            <SchoolIcon size="lg" />
            <CardHeader id="f1" title="Universidad" meta="2016 a 2020" />
            <p>Base en sistemas y bases de datos.</p>
          </Card>
          <Card aria-labelledby="f2">
            <BookIcon size="lg" />
            <CardHeader id="f2" title="Formación continua" meta="Todos los años" />
            <p>Lo que pide cada proyecto.</p>
          </Card>
        </Grid>
      </Section>

      <Section id="contacto" title="Contacto" lead="¿Tenés un proyecto en mente? Escribime y lo charlamos.">
        <LinkButton href="mailto:hola@ejemplo.com" variant="primary" size="lg" icon={<MailIcon />}>
          Escribime
        </LinkButton>
      </Section>
    </Container>
    <Footer
      brand="Estudio Ejemplo"
      description="Webs y aplicaciones para pymes y profesionales."
      groups={[
        {
          title: "Estudio",
          links: [
            { href: "#trayectoria", label: "Trayectoria" },
            { href: "#servicios", label: "Servicios" },
          ],
        },
        { title: "Contacto", links: [{ href: "mailto:hola@ejemplo.com", label: "hola@ejemplo.com" }] },
      ]}
      legal="© 2026 Estudio Ejemplo · Buenos Aires"
    />
  </>,
);
