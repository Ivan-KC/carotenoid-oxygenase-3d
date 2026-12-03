
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "https://github.com/Ivan-KC/carotenoid-oxygenase-3d/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "Carotenoid Oxygenase 3D",
        short_name: "Oxygenase 3D",
        description:
          "Visualización interactiva de la oxigenasa de carotenoides 2BIW.",
        theme_color: "#101820",
        background_color: "#101820",
        display: "standalone",
        start_url: "./",
        icons: [
          {
            src: "./icon.svg",
            sizes: "any",
            type: "image/svg+xml",
          },
        ],
      },

      workbox: {
        globPatterns: [
          "**/*.{js,css,html,svg,pdb,cif,sdf}"
        ],
      },
    }),
  ],
});