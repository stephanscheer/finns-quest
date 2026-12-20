import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "./",
  build: {
    rolldownOptions: {
      input: {
        spiel: fileURLToPath(new URL("./index.html", import.meta.url)),
        eltern: fileURLToPath(new URL("./eltern.html", import.meta.url)),
      },
    },
  },
  server: { host: true },
  preview: { host: true },
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      includeAssets: ["img/*.webp", "icons/*.png", "fonts/OFL.txt"],
      manifest: {
        name: "Finns Quest",
        short_name: "Finns Quest",
        description: "Lese-Abenteuer mit Rätseln für Kinder in der 2. Klasse",
        lang: "de",
        start_url: "./",
        scope: "./",
        display: "fullscreen",
        orientation: "any",
        background_color: "#15110d",
        theme_color: "#15110d",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,webp,png,woff2,txt}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
