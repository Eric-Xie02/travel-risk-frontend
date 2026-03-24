import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
const BACKEND = 'https://travel-risk-project-production.up.railway.app';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/auth': { target: BACKEND, changeOrigin: true },
      '/users': { target: BACKEND, changeOrigin: true },
      '/trips': {
        target: BACKEND,
        changeOrigin: true,
        bypass: (req) => {
          if (req.headers.accept?.includes('text/html')) return req.url;
        },
      },
      '/news': { target: BACKEND, changeOrigin: true },
      '/risk': { target: BACKEND, changeOrigin: true },
    },
  },
});
