import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { offlineShell } from "./tools/offline-shell.mjs";

export default defineConfig(({ command, mode }) => ({
  base: mode === "canonical" ? "/ManaSpec/" : mode === "pages" ? "/ManaSpec/react-spike/" : "./",
  plugins: [react(), offlineShell()],
  define: { __MANASPEC_OFFLINE_SHELL__: JSON.stringify(command === "build") },
  build: {
    outDir: mode === "canonical" ? "dist-canonical" : "dist",
    emptyOutDir: true,
    sourcemap: true,
  },
}));
