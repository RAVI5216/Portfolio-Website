import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/Portfolio-Website/",
  build: {
    outDir: "docs",
  },
  plugins: [react()],
});
