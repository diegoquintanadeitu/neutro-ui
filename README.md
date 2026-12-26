<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo-oscuro.svg" />
  <img src="public/logo-claro.svg" alt="" width="64" height="64" />
</picture>

# neutro-ui

**Las piezas para construir cualquier web, ya resueltas y probadas.** Componentes accesibles de React para sitios,
tiendas, paneles y aplicaciones: vos ponés el contenido y la lógica de tu producto.

**Catálogo con todos los componentes y dos páginas de ejemplo:** https://neutro-ui.diegoquintana.ar/

- **Para qué sirve:** que cada proyecto no tenga que rehacer, ni volver a probar, los mismos botones, formularios, menús,
  ventanas y avisos. Están hechos para teclado y lector de pantalla, para celular, y en claro y oscuro.
- **Es pública y gratuita**, con licencia MIT: se puede usar, copiar y modificar, también en proyectos comerciales.
- **Viene con estilos** neutros, los del sistema. Con unas pocas variables de CSS toma la identidad de tu marca.
- **Está hecha según estándares:** WCAG 2.2 nivel AA, los patrones de WAI-ARIA (APG), HTML nativo antes que JavaScript y
  las preferencias de cada persona (tema oscuro, menos movimiento, alto contraste).

## Uso

```bash
npm install neutro-ui
```

```tsx
import { Button, Card, CardHeader } from "neutro-ui";
import "neutro-ui/styles.css";
```

```html
<body class="nu-root">…</body>
```

- `class="nu-root"` aplica fondo, color y tipografía a la página.
- Claro u oscuro sigue al sistema. Para forzarlo: `<html data-scheme="light">` o `data-scheme="dark"`. `SchemeToggle`
  lo hace y recuerda la elección en `localStorage` (`nu-scheme`).
- Cada componente tiene una sola clase (`nu-btn`, `nu-card`…). Las variantes son atributos, como `data-variant="primary"`.
- La hoja trae todos los estilos: con esa línea tu web se ve como el catálogo.
- Necesita React 19. Los textos que traen los componentes están en español y se cambian con props.

## Qué trae

- **Acciones:** `Button` · `ButtonGroup` · `LinkButton` · `Link` · `Menu` · `ToggleGroup`
- **Formularios:** `TextField` · `TextArea` · `Select` · `Combobox` · `Checkbox` · `RadioGroup` · `Switch` · `Slider` ·
  `FileField` · `CopyField`
- **Fechas:** `DatePicker` · `DateTimePicker` · `DateRangePicker` · `Calendar`
- **Composición:** `Container` · `Stack` · `Grid` · `Section` · `PageHeader` · `SidebarLayout` · `Heading` · `Divider`
- **Contenido:** `Card` · `CardHeader` · `Badge` · `Avatar` · `Stat` · `TagList` · `Table` · `Timeline` · `Accordion` · `Tabs` ·
  `CodeBlock`
- **Avisos y espera:** `Alert` · `ToastProvider` y `useToast` · `Dialog` · `ConfirmDialog` · `Drawer` · `Tooltip` ·
  `EmptyState` · `Loading` · `Progress` · `Skeleton`
- **Navegación:** `NavBar` · `BackBar` · `SideNav` · `Breadcrumbs` · `Pagination` · `Stepper` · `Footer` · `SkipLink`
- **Otros:** `Reveal` · `SchemeToggle` · `VisuallyHidden`
- **Íconos**, en `neutro-ui/icons`, uno por export; con `Icon` se arman los propios:

```tsx
import { DownloadIcon } from "neutro-ui/icons";
```

Las animaciones vienen incluidas y solo corren si la persona no pidió menos movimiento. Se ven todas juntas en
[el catálogo](https://neutro-ui.diegoquintana.ar/#animaciones).

En el catálogo hay dos páginas completas armadas sin CSS propio: una web de presentación y un panel.

## Darle identidad a un producto

La librería no trae marcas. Cada producto redefine las variables que necesite en su propio CSS:

```css
:root {
  --nu-primary: light-dark(#7a1fa2, #d9a5f0);
  --nu-on-primary: light-dark(#ffffff, #2a0a38);
  --nu-font-body: "Mi Fuente", system-ui, sans-serif;
}
```

La lista completa está en [`src/styles/tokens.css`](src/styles/tokens.css). Al cambiar colores, revisá el contraste:
4.5:1 en texto y 3:1 en bordes de campos y foco.

## Agregar un componente

Las reglas y la lista de lo que tiene que cumplir están en [AGENTS.md](AGENTS.md).

## Desarrollo

```bash
npm run dev
```

Abre el catálogo en http://localhost:5190.

| Comando | Qué hace |
|---|---|
| `npm run validate` | Lint con reglas de accesibilidad, tests, build y validación del paquete |
| `npm run ux` | Audita el catálogo compilado con ux-sim, en los motores de Chrome, Safari y Firefox, en claro y oscuro, celular y escritorio, con menús y ventanas abiertos |
| `npm run ux:voz` | Recorre el catálogo con VoiceOver y guarda lo que dice. Solo en Mac; los permisos están en el README de ux-sim |
| `npm run check` | Los dos anteriores. Corre solo antes de cada `git push` y de `npm publish` |

`npm run ux` necesita el repo `ux-sim` al lado de este, o su carpeta en `UX_SIM_DIR`. No pasa si hay algún problema
alto o crítico de accesibilidad, aunque el puntaje sea bueno.

Pasar estos controles **no certifica** WCAG: falta probar con lectores de pantalla reales y revisar lo que necesita
criterio humano en cada producto.

## Navegadores

Usa `light-dark()`, `color-mix()` y la Popover API: Chrome y Edge 123, Safari 17.5 y Firefox 125 en adelante. Vite adapta
`light-dark()` a navegadores anteriores al compilar.

## Licencia

MIT. Íconos de terceros: ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
