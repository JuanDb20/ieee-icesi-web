// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Dominio de produccion. El sitemap y las URLs canonicas se generan a partir
// de este valor, asi que si cambia hay que actualizarlo aqui tambien.
const SITE_URL = "https://ieeeicesi.com";

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
