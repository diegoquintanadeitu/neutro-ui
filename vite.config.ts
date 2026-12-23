import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// `vite build` arma la librería; `vite build --mode demo`, la página de demostración.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Puerto propio, para no chocar con otros proyectos. Si está ocupado avisa, en vez de pasar a otro sin decirlo.
  server: { port: 5190, strictPort: true },
  build:
    mode === "demo"
      ? { outDir: "dist-demo", rollupOptions: { input: ["index.html", "ejemplo-web.html", "ejemplo-panel.html"] } }
      : {
          copyPublicDir: false,
          minify: false,
          lib: { entry: { index: resolve(import.meta.dirname, "src/index.ts"), icons: resolve(import.meta.dirname, "src/icons.tsx") }, formats: ["es" as const] },
          rollupOptions: {
            external: ["react", "react/jsx-runtime"],
            // Para que se pueda importar desde componentes de servidor (Next.js).
            output: { banner: '"use client";' },
          },
        },
  test: { environment: "jsdom", globals: true, setupFiles: "test/setup.ts", include: ["test/**/*.test.{ts,tsx}"] },
}));
