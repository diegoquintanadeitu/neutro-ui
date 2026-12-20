// Une las hojas sin transformarlas: el empaquetador de cada proyecto decide qué navegadores soportar.
import { readFileSync, writeFileSync } from "node:fs";

const read = (name) => readFileSync(`src/styles/${name}.css`, "utf8");
writeFileSync("dist/styles.css", `${read("tokens")}\n${read("components")}`);
