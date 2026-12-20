import { Card, Grid, Icon, Stack } from "../../src";
import * as icons from "../../src/icons";
import type { Entry } from "../entries";

const ALL = Object.entries(icons);
const BRANDS = ["GitHubIcon", "InstagramIcon", "LinkedInIcon", "WhatsAppIcon"];

function IconGrid({ items }: { items: typeof ALL }) {
  return (
    <Grid as="ul" columns="sm" gap={3}>
      {items.map(([name, Component]) => (
        <Card key={name} as="li">
          <Stack direction="row" gap={3}>
            <Component size="lg" />
            {name.replace("Icon", "")}
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}

function Example1() {
  return (
    <Stack direction="row" gap={3}>
      <icons.MailIcon size="sm" />
      <icons.MailIcon />
      <icons.MailIcon size="lg" />
    </Stack>
  );
}

function Example2() {
  return (
    <IconGrid items={ALL.filter(([n]) => !BRANDS.includes(n))} />
  );
}

function Example3() {
  return (
    <IconGrid items={ALL.filter(([n]) => BRANDS.includes(n))} />
  );
}

function Example4() {
  return (
    <Stack direction="row" gap={3}>
      <Icon size="lg">
        <path d="M3 6h18l-2 9H6L4 3H2M8 20h.01M17 20h.01" />
      </Icon>
      Carrito
    </Stack>
  );
}

export default {
  name: "Icon",
  description: "Íconos de trazo que heredan color y tamaño del texto. Son decorativos salvo que tengan label. Icon arma los propios de cada producto.",
  code: `import { DownloadIcon } from "neutro-ui/icons";

<DownloadIcon />
<CheckIcon label="Incluido" />
<Icon><path d="M4 12h16" /></Icon>`,
  examples: [
    { title: "Tamaños", Example: Example1 },
    { title: "Interfaz", Example: Example2 },
    { title: "Logos para enlazar a otros servicios", Example: Example3 },
    { title: "Propio del producto", Example: Example4 },
  ],
} satisfies Entry;
