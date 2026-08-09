// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Dominio de produccion. El sitemap y las URLs canonicas se generan a partir
// de este valor, asi que si cambia hay que actualizarlo aqui tambien.
const SITE_URL = "https://ieeeicesi.com";

// https://astro.build/config
export default defineConfig({
  // ────────────────────────────────────────────────
  // `site` = dominio de producción.
  // Es OBLIGATORIO para tres cosas:
  //   1. que @astrojs/sitemap genere el sitemap (sin esto no genera nada),
  //   2. que las URL canónicas se construyan absolutas,
  //   3. que las imágenes de Open Graph tengan URL absoluta.
  // Si cambia el dominio, actualízalo aquí Y en src/data/site.ts.
  // ────────────────────────────────────────────────
  site: "https://ieeeicesi.com",

  integrations: [
    sitemap({
      // La 404 no debe indexarse, así que la sacamos del sitemap.
      filter: (page) => !page.includes("/404"),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
