// ============================================
// IDIOMAS — IEEE ICESI
// El sitio es en español. Hay una versión en inglés (/en/) con las páginas
// que más leen visitantes internacionales (IEEE Región 9, conferencistas,
// aliados). Para añadir otra página traducida: créala en src/pages/en/ y
// agrega su par aquí.
// ============================================
export type Lang = "es" | "en";

/** Página en español → su versión en inglés. */
export const EN_PAIRS: Record<string, string> = {
  "/": "/en/",
  "/join-us/": "/en/join/",
  "/privacidad/": "/en/privacy/",
};
const ES_PAIRS = Object.fromEntries(Object.entries(EN_PAIRS).map(([es, en]) => [en, es]));

const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

export const langOf = (path: string): Lang => (path === "/en" || path.startsWith("/en/") ? "en" : "es");

/** Ruta equivalente en el otro idioma, o null si la página no tiene traducción. */
export function counterpart(path: string): string | null {
  const p = withSlash(path);
  return langOf(p) === "en" ? (ES_PAIRS[p] ?? null) : (EN_PAIRS[p] ?? null);
}

/** Destino del selector de idioma: la traducción si existe; si no, el inicio del otro idioma. */
export const switchHref = (path: string) => counterpart(path) ?? (langOf(path) === "en" ? "/" : "/en/");
