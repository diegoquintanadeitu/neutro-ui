import { StrictMode } from "react";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
// Solo los estilos de la librería: un ejemplo que necesite CSS propio muestra que falta una pieza.
import "../../src/styles/tokens.css";
import "../../src/styles/components.css";

export const mount = (page: ReactNode) => createRoot(document.getElementById("root")!).render(<StrictMode>{page}</StrictMode>);
