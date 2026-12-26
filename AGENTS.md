# neutro-ui: estándar del proyecto

Design system público, base de todos los productos (hoy diegoquintana.ar y preview-gate).

**Reparto:** la librería resuelve interfaz, accesibilidad y comportamiento. Cada producto pone contenido, lógica de
negocio y su tema (variables CSS). Si un producto necesita CSS para armar una pantalla, falta una pieza acá.

## Reglas

1. **Sin marca.** Colores y tipografía del sistema, en claro y oscuro. Nada de temas de productos en este repo.
2. **Una clase por componente** (`nu-*`). Variantes en `data-*`, estados en `aria-*`. Solo tokens, nunca valores sueltos.
   Si un producto no logra su look con variables, se agrega un token con valor neutro.
3. **Nativo primero:** `<dialog>`, `<select>`, `<fieldset>`, antes que reconstruirlos con JavaScript.
4. **Sin dependencias en producción** más que React. Las de desarrollo se consultan antes de sumarlas.
5. **WCAG 2.2 AA** y los patrones de WAI-ARIA APG. Zona táctil de 44 px, foco visible, todo usable con teclado y el
   significado nunca solo en el color.
6. **Movimiento** corto y con función, siempre dentro de `prefers-reduced-motion: no-preference`. El estado final no
   depende de la animación. Todo lo que se toca responde al pulsarlo: si sumás un control nuevo, agregalo a la lista
   "Al pulsar" de `components.css`. Lo deshabilitado no responde y muestra el cursor de bloqueado.
7. **Textos en español** rioplatense por defecto y siempre reemplazables con props.
8. **Sin lógica de negocio:** nada de pedidos a servidores, rutas ni datos de un producto.
9. **Base y compuestos.** `src/components/` tiene las piezas; `src/patterns/`, lo que se arma con ellas (Footer,
   SideNav). Un compuesto reutiliza piezas ya probadas antes que crear estilos: no se duplica código que ya existe.
   Si una página de ejemplo se ve mal, se corrige el componente y no la página. La base nunca importa un compuesto.
10. Se agrega lo que un producto necesita y sirve a más de uno, de a un componente.

## Un componente está listo cuando

- Está en `src/components/` o `src/patterns/`, exportado en `src/index.ts` (o en `src/icons.tsx` si es un ícono).
- Tiene su ficha en `demo/entries/` (un test lo exige), con los ejemplos en grupos (variantes, tamaños, estados, casos
  de uso) y textos de productos reales. Los enlaces de un ejemplo llevan una dirección creíble (`/pedidos`) y el catálogo no los sigue. Los compuestos dicen con qué están hechos en `builtWith` y, si aplica, aparece en una página de ejemplo.
- Tiene tests de lo que hace: nombre accesible, teclado, foco y estados. No de clases ni de estilos.
- Si muestra algo al usarlo (menú, ventana, error), ese estado está en `states` de `ux-sim.config.json`.
- `npm run check` pasa y se lo miró en claro, oscuro y celular.

## Controles (`npm run check`, también antes de cada push y de publicar)

| Control | Qué prueba |
|---|---|
| oxlint con `jsx-a11y` | Errores de accesibilidad y de React en el código. Una excepción lleva su motivo escrito |
| TypeScript | Tipos |
| Vitest | Comportamiento. Cualquier aviso de React por consola es un error |
| `publint` y `attw` | Que el paquete se importe bien, con sus tipos |
| Uso parcial | Que importar un componente no arrastre a los demás. No hay límite de peso: la librería puede crecer |
| ux-sim | En los motores de Chrome, Safari y Firefox: axe, teclado, foco, 320 px, espaciado de texto, contenido pegado a los bordes, movimiento y estados, en claro y oscuro, celular y escritorio |

Aparte, `npm run ux:voz` recorre el catálogo con VoiceOver y guarda lo que dice en `ux-report/voiceover.md`. Se corre
antes de cada versión y lo lee una persona. Lo que ningún control cubre: NVDA en Windows, un iPhone real y el criterio
humano sobre los textos. Antes de una versión mayor se revisa a mano.

## Versiones

SemVer. Cambiar o sacar una prop, un token, una clase o un `data-*` es un cambio mayor. Mientras la versión empiece con 0, un cambio mayor sube el
segundo número. Todo cambio que llega al paquete o al catálogo se anota en `CHANGELOG.md`, en "Sin publicar"; al
publicar, esa sección pasa a llevar el número y la fecha.

Publica `.github/workflows/publish.yml` cuando llega a `main` una versión que no está en npm, después de que el dueño
lo aprueba en GitHub (entorno `npm`). Si hay que volver a lanzarla: Actions → Publicar → Run workflow. Subir el número en
`package.json` es la decisión de publicar, y no tiene vuelta atrás: se hace solo cuando la persona lo pide. Sin
cambiar el número, un push a `main` actualiza el catálogo y no npm.

El logo es del catálogo y del README, nunca de la librería. Sale de `scripts/logo.mjs`: se cambia ahí y se regenera.
