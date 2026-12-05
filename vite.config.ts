import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  plugins: [preact()],
  preview: {
    allowedHosts: ["language-converter-miniapp-production.up.railway.app"],
  },
  build: { target: "es2022", cssMinify: true },
});
