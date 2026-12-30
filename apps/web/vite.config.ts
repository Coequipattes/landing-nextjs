import { defineConfig } from "vite";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitroV2Plugin } from "@tanstack/nitro-v2-vite-plugin";

import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Nitro produit un serveur Node autonome (.output/server/index.mjs), équivalent
// de l'ancien `output: "standalone"` + `next start` de Next.js. Cf. skill
// @tanstack/start-client-core#start-core/deployment.
//
// Dossier distinct de public/assets, pour ne marquer "immutable" que les
// fichiers dont le nom contient un hash.
const BUILD_ASSETS_DIR = "_build";

const config = defineConfig({
  build: { assetsDir: BUILD_ASSETS_DIR },
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart(),
    nitroV2Plugin({
      // Sans ça, Nitro réimporte getCookie & co. de h3 dans le bundle SSR, qui
      // les déclare déjà (« symbol has already been declared »).
      imports: false,
      // .br/.gz générés au build pour le JS, le CSS et les SVG.
      compressPublicAssets: { brotli: true, gzip: true },
      routeRules: {
        "/**": {
          headers: {
            "x-content-type-options": "nosniff",
            "x-frame-options": "DENY",
            "content-security-policy": "frame-ancestors 'none'",
            "referrer-policy": "strict-origin-when-cross-origin",
          },
        },
        // Fichiers de build, nom haché : cache définitif.
        [`/${BUILD_ASSETS_DIR}/**`]: {
          headers: { "cache-control": "public, max-age=31536000, immutable" },
        },
        // Fichiers de public/, nom stable : cache d'une semaine.
        "/assets/**": {
          headers: { "cache-control": "public, max-age=604800" },
        },
        "/logo/**": { headers: { "cache-control": "public, max-age=604800" } },
      },
    }),
    viteReact(),
  ],
});

export default config;
