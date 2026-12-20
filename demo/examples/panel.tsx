import { useState } from "react";
import type { FormEvent } from "react";
import { Badge, Button, Card, CardHeader, ConfirmDialog, Container, CopyField, Dialog, EmptyState, Footer, Menu, NavBar, PageHeader, SchemeToggle, Select, SkipLink, Stack, Switch, Table, TextField, ToastProvider, ToggleGroup, useToast } from "../../src";
import { MoreIcon } from "../../src/icons";
import { mount } from "./mount";

type Web = { name: string; url: string; plan: "gratis" | "pago"; people: number };
type Filter = "todas" | Web["plan"];
const START: Web[] = [
  { name: "Catálogo", url: "catalogo.ejemplo.com", plan: "pago", people: 12 },
  { name: "Intranet", url: "intranet.ejemplo.com", plan: "gratis", people: 3 },
];

function Panel() {
  const [webs, setWebs] = useState(START);
  const [filter, setFilter] = useState<Filter>("todas");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string>();
  const [removing, setRemoving] = useState<Web>();
  const toast = useToast();
  const shown = webs.filter((w) => filter === "todas" || w.plan === filter);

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

  return (
    <>
      <SkipLink />
        <NavBar
        sticky
          brand="Panel Ejemplo"
          items={[
            { href: "/ejemplo-panel.html", label: "Webs", current: true },
            { href: "#conexion", label: "Conexión" },
          ]}
          actions={<SchemeToggle />}
        />
      <Container as="main" id="contenido" tabIndex={-1}>
        <PageHeader title="Webs" lead="Las que piden login antes de mostrarse." actions={<Button variant="primary" onClick={() => setAdding(true)}>Agregar web</Button>} />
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
            <Table label="Webs" head={["Web", "Plan", "Personas", "Acciones"]}>
              {shown.map((w) => (
                <tr key={w.url}>
                  <td>
                    <strong>{w.name}</strong>
                    <br />
                    {w.url}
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
                        { label: "Ver personas", href: "#conexion" },
                        { label: "Eliminar", danger: true, onSelect: () => setRemoving(w) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </Table>
          ) : (
            <EmptyState action={<Button onClick={() => setAdding(true)}>Agregar web</Button>}>No hay webs con este filtro.</EmptyState>
          )}
          <Card id="conexion" aria-labelledby="conexion-title">
            <CardHeader id="conexion-title" level={2} title="Conexión" />
            <CopyField label="Identificador" value="web_8f3a21" />
            <Switch label="Pedir un segundo paso al entrar" hint="Un código del teléfono, además de la contraseña." defaultChecked />
          </Card>
        </Stack>
      </Container>

      <Footer brand="Panel Ejemplo" legal="Versión 2.4 · Todos los sistemas funcionan bien" />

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
        <Stack gap={4}>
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
        </Stack>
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
        Las personas pierden el acceso. No se puede deshacer.
      </ConfirmDialog>
    </>
  );
}

mount(
  <ToastProvider>
    <Panel />
  </ToastProvider>,
);
