import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served at the domain root (dev.bakery.brinovax.com / bakery.brinovax.com).
// CloudFront rewrites 403/404 to index.html so client-side routes work on refresh.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: { outDir: "dist" },
});
