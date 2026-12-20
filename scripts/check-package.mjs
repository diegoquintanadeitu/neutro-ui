// El paquete que se publica: que se pueda importar en cualquier proyecto, con sus tipos, y que cada web cargue
// solo los componentes que usa. La librería puede crecer todo lo que haga falta: por eso no hay un límite de peso.
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "vite";

const run = (args) => spawnSync("npx", args, { stdio: "inherit" }).status === 0;
let ok = run(["publint", "--strict"]);
ok = run(["attw", "--pack", ".", "--profile", "esm-only", "--exclude-entrypoints", "styles.css"]) && ok;

/** Compila una web que solo tiene esa línea y devuelve lo que cargaría, sin contar React. */
async function bundle(code) {
  const id = "virtual:app";
  const dist = (file) => resolve("dist", file);
  const result = await build({
    configFile: false,
    logLevel: "error",
    plugins: [{ name: "app", resolveId: (source) => (source === id ? id : null), load: (source) => (source === id ? code : null) }],
    resolve: { alias: [{ find: /^neutro-ui$/, replacement: dist("index.js") }, { find: "neutro-ui/icons", replacement: dist("icons.js") }] },
    build: { write: false, rollupOptions: { input: id, external: ["react", "react/jsx-runtime"], preserveEntrySignatures: "strict" } },
  });
  return [result].flat().flatMap((r) => r.output).map((o) => o.code ?? "").join("");
}
const size = (code) => `${(gzipSync(code).length / 1000).toFixed(1)} kB`;

const all = await bundle('export * from "neutro-ui"; export * from "neutro-ui/icons";');
const one = await bundle('export { Button } from "neutro-ui"; export { CheckIcon } from "neutro-ui/icons";');
console.log(`Toda la librería: ${size(all)}. Solo Button y un ícono: ${size(one)}.`);
// Marcas de otras piezas: si aparecen, importar un botón arrastra lo que no se usa.
const dragged = ["nu-dialog", "nu-side", "nu-timeline", "nu-table", "M12 3a6 6 0 0 0 9 9"].filter((mark) => one.includes(mark));
if (!one.includes("nu-btn") || dragged.length) {
  console.error(`Importar un botón arrastra otras piezas: ${dragged.join(", ")}`);
  ok = false;
}
process.exit(ok ? 0 : 1);
