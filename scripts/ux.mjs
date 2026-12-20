// Control de calidad con ux-sim: compila el catálogo, lo audita en un navegador real (claro y oscuro, celular y
// escritorio) y falla si hay un problema alto o crítico de accesibilidad.
// Con `escuchar` lo recorre con VoiceOver y guarda lo que dice (solo Mac, usa la pantalla y el sonido).
// ux-sim es un repo aparte: se busca al lado de este, o donde diga UX_SIM_DIR.
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { preview } from "vite";

const cli = resolve(process.env.UX_SIM_DIR ?? "../ux-sim", "packages/cli/src/cli.js");
if (!existsSync(cli)) {
  console.error(`No encuentro ux-sim en ${cli}.\nClonalo al lado de este repo o indicá su carpeta con UX_SIM_DIR.`);
  process.exit(1);
}
const run = (cmd, args) => spawnSync(cmd, args, { stdio: "inherit" }).status ?? 1;

if (run("npm", ["run", "build:demo"])) process.exit(1);

const server = await preview({ mode: "demo", preview: { port: 4173, strictPort: true } });
// En otro proceso y sin bloquear: este sigue sirviendo el catálogo mientras ux-sim lo recorre.
const code = await new Promise((done) => spawn(process.execPath, [cli, process.argv[2] ?? "run", "-c", "ux-sim.config.json", "-o", "ux-report"], { stdio: "inherit" }).on("close", (c) => done(c ?? 1)));
await server.close();
process.exit(code);
