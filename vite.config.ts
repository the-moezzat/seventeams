import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "esnext",
  },
  server: {
    port: 4000,
    open: true,
    // Proxy API to backend in dev to avoid CORS (use VITE_API_URL=/api when using this)
    proxy: {
      "/api": {
        target: "https://f379q2rhnfbworcquz4900cx.7teamstech.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
