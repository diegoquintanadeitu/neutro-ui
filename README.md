# neutro-ui

Design system de React **sin marca**. Trae lo que hace usable y accesible a un componente: estructura, teclado, foco
visible, tamaño táctil y espaciado. Los colores y la tipografía son los del sistema, en claro y en oscuro.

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
- Necesita React 19. Los textos que traen los componentes están en español y se cambian con props.

## Qué trae

- **Acciones:** `Button` · `LinkButton` · `Link` · `ToggleGroup`
- **Formularios:** `TextField` · `TextArea` · `Select` · `Checkbox` · `RadioGroup` · `CopyField`
- **Composición:** `Container` · `Stack` · `Grid` · `Section` · `PageHeader` · `Heading`
- **Contenido:** `Card` · `CardHeader` · `Badge` · `TagList` · `Table` · `Timeline` · `Accordion` · `CodeBlock`
- **Avisos:** `Alert` · `Loading` · `EmptyState` · `Dialog` · `ConfirmDialog`
- **Página:** `NavBar` · `SideNav` · `SidebarLayout` · `Footer` · `SkipLink` · `SchemeToggle` · `VisuallyHidden`
- **Íconos**, en `neutro-ui/icons`, uno por export; con `Icon` se arman los propios:

```tsx
import { DownloadIcon } from "neutro-ui/icons";
```

Las animaciones vienen incluidas y solo corren si la persona no pidió menos movimiento.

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

| Comando | Qué hace |
|---|---|
| `npm run validate` | Lint con reglas de accesibilidad, tests, build y validación del paquete |
| `npm run ux` | Audita el catálogo compilado con ux-sim, en claro y oscuro, celular y escritorio, con menús y ventanas abiertos |
| `npm run check` | Los dos anteriores. Corre solo antes de cada `git push` y de `npm publish` |

`npm run ux` necesita el repo `ux-sim` al lado de este, o su carpeta en `UX_SIM_DIR`. No pasa si hay algún problema
alto o crítico de accesibilidad, aunque el puntaje sea bueno.

Pasar estos controles **no certifica** WCAG: falta probar con lectores de pantalla reales y revisar lo que necesita
criterio humano en cada producto.

## Navegadores

Usa `light-dark()` y `color-mix()`: Chrome y Edge 123, Safari 17.5 y Firefox 120 en adelante. Vite adapta
`light-dark()` a navegadores anteriores al compilar.

## Licencia

MIT. Íconos de terceros: ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
