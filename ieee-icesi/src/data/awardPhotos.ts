// Fotos de los premios: se leen solas de src/assets/awards/[slug]/.
// La primera en orden alfabético es la portada (ej. 00-portada.jpg).
import type { ImageMetadata } from "astro";
import type { Award } from "./awards";
import { chapters } from "./chapters";

const all = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/awards/**/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

export function awardPhotos(slug: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([path]) => path.includes(`/awards/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod]) => mod.default);
}

export function awardCover(slug: string): ImageMetadata | undefined {
  return awardPhotos(slug)[0];
}

const CATEGORY_COLORS: Record<Award["category"], string> = {
  Rama: "#00629b",
  Evento: "#01857c",
  Voluntariado: "#b5532e",
  Capítulo: "#7b3fbf",
  Competencia: "#5b5bd6",
};

/** Color de la tarjeta: el del capítulo si es de un capítulo; si no, el de su categoría. */
export function categoryColor(award: Award): string {
  const ch = award.chapter && chapters.find((c) => c.slug === award.chapter);
  return ch ? ch.accent : CATEGORY_COLORS[award.category];
}
