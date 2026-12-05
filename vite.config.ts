import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  plugins: [preact()],
  preview: {
    allowedHosts: ["language-converter-miniapp-production.up.railway.app"],
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      "Pragma": "no-cache",
      "Expires": "0"
    }
  },
  build: { target: "es2022", cssMinify: true }
});
