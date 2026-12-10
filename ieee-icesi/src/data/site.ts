// ============================================
// CONFIGURACIÓN GLOBAL DEL SITIO — IEEE ICESI
// Datos que usan el SEO, el sitemap, las tarjetas para compartir
// en redes (Open Graph) y los datos estructurados (JSON-LD).
//
// Si cambia el dominio, el nombre de la rama o la imagen por
// defecto para compartir, se edita AQUÍ y en ningún otro lado.
// (El dominio también hay que actualizarlo en astro.config.mjs,
//  porque Astro necesita conocerlo antes de compilar.)
// ============================================

export const SITE = {
  /** Dominio en producción. SIN barra final. */
  url: "https://ieeeicesi.com",

  /** Nombre corto de la marca. Se usa como sufijo de los títulos. */
  name: "IEEE ICESI",

  /**
   * Título de la home y fallback si una página no pasa `title`.
   * El resto de páginas usan el patrón `titleTemplate`.
   */
  defaultTitle: "IEEE ICESI — Rama Estudiantil de la Universidad Icesi",

  /**
   * Patrón de título por página. El `%s` se reemplaza por el
   * `title` que pasa cada página.
   *   title="Eventos"  →  "Eventos | IEEE ICESI"
   */
  titleTemplate: "%s | IEEE ICESI",

  /** Description por defecto (si una página no pasa la suya). */
  defaultDescription:
    "Rama Estudiantil IEEE de la Universidad Icesi: capítulos técnicos, Women in Engineering, eventos, talleres y una comunidad de estudiantes de distintas carreras en Cali, Colombia.",

  /**
   * Imagen por defecto para compartir en redes (Open Graph).
   * Debe vivir en public/ y medir 1200×630 px.
   */
  defaultImage: "/og-default.jpg",

  /** Idioma + región. Formato Open Graph (guion bajo). */
  locale: "es_CO",

  /** Azul institucional IEEE. Pinta la barra del navegador en móvil. */
  themeColor: "#00629B",
} as const;

/**
 * Recorta un texto para usarlo como meta description.
 *
 * Los textos de eventos y capítulos están escritos para LEERSE en la página:
 * son párrafos completos de 200-300 caracteres. Google muestra unos 160 y
 * corta el resto con "…", así que una description larga no es más
 * información: es una frase partida a mitad.
 *
 * Corta en el último espacio antes del límite para no partir una palabra.
 * El texto completo se sigue mostrando en la página; esto solo afecta a la
 * etiqueta del <head>.
 */
export function metaDescription(text: string, max = 157): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max).replace(/\s+\S*$/, "") + "…";
}
