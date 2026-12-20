import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Avatar, BackBar, Badge, Button, Card, CardHeader, ConfirmDialog, CopyField, Dialog, EmptyState, Grid, Menu, NavBar, NoWrap, PageHeader, Progress, SchemeToggle, Select, SidebarLayout, SideNav, SkipLink, Stack, Stat, Switch, Table, TextField, Timeline, TimelineItem, ToastProvider, ToggleGroup, useToast } from "../../src";
import { CopyIcon, GlobeIcon, HomeIcon, LogOutIcon, MailIcon, MoreIcon, PlusIcon, SettingsIcon, TrashIcon, UserIcon, UsersIcon } from "../../src/icons";
import { mount } from "./mount";

type Web = { name: string; url: string; plan: "gratis" | "pago"; people: number };
type Filter = "todas" | Web["plan"];
const START: Web[] = [
  { name: "Catálogo", url: "catalogo.ejemplo.com", plan: "pago", people: 12 },
  { name: "Intranet", url: "intranet.ejemplo.com", plan: "gratis", people: 3 },
  { name: "Tienda mayorista", url: "mayorista.ejemplo.com", plan: "pago", people: 28 },
  { name: "Campaña de verano", url: "verano.ejemplo.com", plan: "gratis", people: 5 },
];
const PEOPLE = [
  { name: "Ana Ruiz", mail: "ana@ejemplo.com", role: "Administra", last: "Hoy, 9:12" },
  { name: "Bruno Díaz", mail: "bruno@ejemplo.com", role: "Edita", last: "Ayer, 18:40" },
  { name: "Carla Gómez", mail: "carla@ejemplo.com", role: "Solo mira", last: "12 mar" },
];
const VIEWS = [
  { id: "inicio", label: "Inicio", icon: <HomeIcon /> },
  { id: "webs", label: "Webs", icon: <GlobeIcon /> },
  { id: "personas", label: "Personas", icon: <UsersIcon /> },
  { id: "ajustes", label: "Ajustes", icon: <SettingsIcon /> },
];

const viewInUrl = () => VIEWS.find((v) => `#${v.id}` === window.location.hash);

/** La pantalla elegida sale de la dirección (#webs). En un producto la resuelve su router. */
function useView() {
  const [view, setView] = useState(() => viewInUrl() ?? VIEWS[0]);
  useEffect(() => {
    const update = () => {
      const next = viewInUrl();
      if (!next) return;
      setView(next);
      window.scrollTo(0, 0);
      document.getElementById("contenido")?.focus();
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return view;
}

function Home({ webs }: { webs: Web[] }) {
  return (
    <>
      <PageHeader title="Inicio" lead="Cómo viene tu equipo este mes." />
      <Stack gap={5}>
        <Grid columns="sm">
          <Card as="div">
            <Stat label="Webs activas" value={webs.length} detail="1 nueva esta semana" />
          </Card>
          <Card as="div">
            <Stat label="Personas con acceso" value={webs.reduce((n, w) => n + w.people, 0)} detail="4 sin confirmar" />
          </Card>
          <Card as="div">
            <Stat label="Ingresos del mes" value="1.204" detail="8% más que en febrero" />
          </Card>
        </Grid>
        <Grid columns="lg">
          <Card aria-labelledby="actividad">
            <CardHeader id="actividad" level={2} title="Actividad" />
            <Timeline label="Actividad">
              <TimelineItem period="Hoy, 9:12">Ana sumó a 3 personas a Catálogo</TimelineItem>
              <TimelineItem period="Ayer, 18:40">Bruno publicó Campaña de verano</TimelineItem>
              <TimelineItem period="12 mar">Carla entró por primera vez</TimelineItem>
            </Timeline>
          </Card>
          <Card aria-labelledby="uso">
            <CardHeader id="uso" level={2} title="Uso del plan" />
            <Progress label="Personas" value={48} max={60} detail="48 de 60" />
            <Progress label="Webs" value={webs.length} max={10} detail={`${webs.length} de 10`} />
          </Card>
        </Grid>
      </Stack>
    </>
  );
}

function Webs({ webs, setWebs }: { webs: Web[]; setWebs: (webs: Web[]) => void }) {
  const [filter, setFilter] = useState<Filter>("todas");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string>();
  const [removing, setRemoving] = useState<Web>();
  const toast = useToast();
  const shown = webs.filter((w) => filter === "todas" || w.plan === filter);
  const addButton = (
    <Button variant="primary" icon={<PlusIcon />} onClick={() => setAdding(true)}>
      Agregar web
    </Button>
  );

  const close = () => {
    setAdding(false);
    setError(undefined);
  };
  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const url = String(data.get("url")).trim();
    if (!/^\S+\.\S+$/.test(url)) return setError("Escribí una dirección completa, por ejemplo mi-web.com");
    setWebs([...webs, { name: String(data.get("name")) || url, url, plan: data.get("plan") as Web["plan"], people: 0 }]);
    toast({ tone: "ok", message: "Web agregada" });
    close();
  };
  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(`https://${url}`);
      toast({ tone: "ok", message: "Dirección copiada" });
    } catch {
      toast({ tone: "bad", message: "No se pudo copiar la dirección" });
    }
  };

  return (
    <>
      <PageHeader title="Webs" lead="Las que piden iniciar sesión antes de mostrarse." actions={addButton} />
      <Stack gap={5}>
        <ToggleGroup
          label="Filtrar webs"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "todas", label: `Todas (${webs.length})` },
            { value: "pago", label: "Pagas" },
            { value: "gratis", label: "Gratis" },
          ]}
        />
        {shown.length ? (
          <Table label="Webs" head={["Web", "Plan", "Personas", "Acciones"]} rowActions>
            {shown.map((w) => (
              <tr key={w.url}>
                <td>
                  <strong>{w.name}</strong>
                  <small>{w.url}</small>
                </td>
                <td>
                  <Badge tone={w.plan === "pago" ? "ok" : "neutral"}>{w.plan === "pago" ? "Pago" : "Gratis"}</Badge>
                </td>
                <td>{w.people}</td>
                <td>
                  <Menu
                    label={`Acciones de ${w.name}`}
                    icon={<MoreIcon />}
                    iconOnly
                    variant="ghost"
                    items={[
                      { label: "Ver personas", icon: <UsersIcon />, href: "#personas" },
                      { label: "Copiar dirección", icon: <CopyIcon />, onSelect: () => copy(w.url) },
                      { label: "Eliminar", icon: <TrashIcon />, danger: true, onSelect: () => setRemoving(w) },
                    ]}
                  />
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <EmptyState action={addButton}>No hay webs con este filtro.</EmptyState>
        )}
      </Stack>

      <Dialog
        open={adding}
        onClose={close}
        title="Agregar web"
        actions={
          <>
            <Button onClick={close}>Cancelar</Button>
            <Button type="submit" form="add-web" variant="primary">
              Agregar
            </Button>
          </>
        }
      >
        <form id="add-web" noValidate onSubmit={add}>
          <Stack gap={4}>
            <TextField label="Dirección" name="url" inputMode="url" autoComplete="url" required hint="La que se ve en el navegador." error={error} />
            <TextField label="Nombre" name="name" hint="Si queda vacío se usa la dirección." />
            <Select label="Plan" name="plan" defaultValue="gratis">
              <option value="gratis">Gratis</option>
              <option value="pago">Pago</option>
            </Select>
          </Stack>
        </form>
      </Dialog>
      <ConfirmDialog
        open={!!removing}
        title={`¿Eliminar ${removing?.name}?`}
        confirmLabel="Eliminar web"
        danger
        onCancel={() => setRemoving(undefined)}
        onConfirm={() => {
          setWebs(webs.filter((w) => w !== removing));
          toast({ message: `${removing?.name} eliminada`, action: { label: "Deshacer", onClick: () => setWebs(webs) } });
          setRemoving(undefined);
        }}
      >
        Las personas pierden el acceso enseguida.
      </ConfirmDialog>
    </>
  );
}

function People() {
  const toast = useToast();
  return (
    <>
      <PageHeader title="Personas" lead="Quiénes pueden entrar a tus webs." />
      <Table label="Personas" head={["Persona", "Permiso", "Último ingreso", "Acciones"]} rowActions>
        {PEOPLE.map((p) => (
          <tr key={p.mail}>
            <td>
              <Stack direction="row" gap={3}>
                <Avatar name={p.name} size="sm" decorative />
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.mail}</small>
                </span>
              </Stack>
            </td>
            <td>{p.role}</td>
            <td>
              <NoWrap>{p.last}</NoWrap>
            </td>
            <td>
              <Button variant="ghost" iconOnly aria-label={`Reenviar invitación a ${p.name}`} onClick={() => toast({ tone: "ok", message: `Invitación enviada a ${p.name}` })}>
                <MailIcon />
              </Button>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}

function Settings() {
  return (
    <>
      <PageHeader title="Ajustes" lead="Valen para todas las webs del equipo." />
      <Stack gap={5}>
        <Card aria-labelledby="conexion">
          <CardHeader id="conexion" level={2} title="Conexión" />
          <CopyField label="Identificador" value="web_8f3a21" />
        </Card>
        <Card aria-labelledby="seguridad">
          <CardHeader id="seguridad" level={2} title="Seguridad" />
          <Switch label="Pedir un segundo paso al entrar" hint="Un código del teléfono, además de la contraseña." defaultChecked />
          <Switch label="Avisar por correo los ingresos nuevos" />
        </Card>
      </Stack>
    </>
  );
}

const FOLDED = "panel-menu-plegado";

function Panel() {
  const [webs, setWebs] = useState(START);
  const view = useView();
  return (
    <>
      <SkipLink />
      <BackBar href="/" label="Volver al catálogo" message="Estás viendo un panel de ejemplo">
        Volver a neutro-ui
      </BackBar>
      <NavBar
        sticky
        width="full"
        brand="Panel Ejemplo"
        brandHref="#inicio"
        actions={
          <>
            <SchemeToggle />
            <Menu
              label="Ana Ruiz"
              icon={<Avatar name="Ana Ruiz" size="sm" decorative />}
              variant="ghost"
              items={[
                { label: "Mi perfil", icon: <UserIcon />, href: "#ajustes" },
                { label: "Cerrar sesión", icon: <LogOutIcon />, href: "/" },
              ]}
            />
          </>
        }
      />
      <SidebarLayout
        width="full"
        sidebar={
          <SideNav
            label="Panel"
            menuText={view.label}
            collapsible
            defaultCollapsed={localStorage.getItem(FOLDED) === "1"}
            onCollapsedChange={(folded) => localStorage.setItem(FOLDED, folded ? "1" : "0")}
            groups={[{ items: VIEWS.map(({ id, ...item }) => ({ ...item, href: `#${id}`, current: id === view.id })) }]}
          />
        }
      >
        <main id="contenido" tabIndex={-1}>
          {view.id === "inicio" && <Home webs={webs} />}
          {view.id === "webs" && <Webs webs={webs} setWebs={setWebs} />}
          {view.id === "personas" && <People />}
          {view.id === "ajustes" && <Settings />}
        </main>
      </SidebarLayout>
    </>
  );
}

mount(
  <ToastProvider>
    <Panel />
  </ToastProvider>,
);
