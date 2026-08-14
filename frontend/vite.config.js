import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config with a proxy so the frontend can call /api/* directly
// and it forwards to the backend server on port 5000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
