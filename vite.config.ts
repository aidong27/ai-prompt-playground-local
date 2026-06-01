import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "/ai-prompt-playground-local/" : "/",
  plugins: [react()],
}));
