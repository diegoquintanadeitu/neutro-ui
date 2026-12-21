// El logo de neutro-ui: una placa con otra corrida detrás y, recortada en negativo, una n (una u dada vuelta) con el
// punto de la i: n, u, i. Esquinas rectas y un solo color, el del texto.
// Es del catálogo y del README, no de la librería, que no lleva marca. De esta única forma salen todas las variantes:
// `node scripts/logo.mjs` las vuelve a generar en public/.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

// El PNG se dibuja con el navegador de ux-sim, el repo vecino: así neutro-ui no suma dependencias.
const uxSim = resolve(process.env.UX_SIM_DIR ?? "../ux-sim", "packages/core/package.json");
const { chromium } = createRequire(uxSim)("playwright");

const MARK = '<rect x="6" y="6" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" opacity=".45"/><path fill="currentColor" fill-rule="evenodd" d="M2 2h24v24H2z M8 13v9h4v-7h4v7h4v-11H12v2z M8 8h4v3H8z"/>';
const INK = { light: "#111111", dark: "#f2f2f2" };
const svg = (body, attrs = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"${attrs}>${body}</svg>\n`;

const files = {
  // Para usar dentro de una página: toma el color del texto.
  "logo.svg": svg(MARK),
  // README de GitHub: no hereda colores, va uno por tema.
  "logo-claro.svg": svg(MARK, ` color="${INK.light}"`),
  "logo-oscuro.svg": svg(MARK, ` color="${INK.dark}"`),
  // Pestaña del navegador: sigue el tema del sistema.
  "favicon.svg": svg(`<style>svg{color:${INK.light}}@media (prefers-color-scheme:dark){svg{color:${INK.dark}}}</style>${MARK}`),
};
for (const [name, content] of Object.entries(files)) writeFileSync(`public/${name}`, content);

// Pantalla de inicio del iPhone: PNG con fondo, porque iOS no usa SVG ni transparencia.
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 180, height: 180 } });
await page.setContent(`<body style="margin:0;background:#fff;display:grid;place-items:center;height:180px">${svg(MARK, ` width="120" height="120" color="${INK.light}"`)}</body>`);
writeFileSync("public/apple-touch-icon.png", await page.screenshot());
await browser.close();
console.log("Logo generado en public/:", [...Object.keys(files), "apple-touch-icon.png"].join(", "));
