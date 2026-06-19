import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Served from https://aaryanraj1254.github.io/portfolio/ — so production assets
// need the "/portfolio/" base. Dev stays at "/".
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/portfolio/" : "/",
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
  },
}));
