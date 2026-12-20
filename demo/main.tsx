import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles/tokens.css";
import "../src/styles/components.css";
import { ToastProvider } from "../src";
import { Catalog } from "./Catalog";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ToastProvider>
      <Catalog />
    </ToastProvider>
  </StrictMode>,
);
