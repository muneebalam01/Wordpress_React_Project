// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/wp": {
        target: "https://sysinn.net/psykiater.no",
        changeOrigin: true,
        secure: true,
        rewrite: path => path.replace(/^\/wp/, ""),
      },
    },
  },
});
