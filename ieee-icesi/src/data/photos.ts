// ============================================
// FOTOS POR GRUPO — IEEE ICESI
// ============================================
// Una persona puede tener una foto distinta en cada grupo donde aparece,
// para que quien está en varios capítulos no salga con la misma foto en todos.
//
// CÓMO ESCOGER LA FOTO:
//   Crea la carpeta src/assets/images/members/[persona]/ (slug = nombre en
//   minúsculas con guiones, ej. juan-diego-balanta-molina) y nombra cada
//   foto según DÓNDE debe salir:
//     perfil.jpg   → su página de perfil y donde no haya otra más específica
//     rama.jpg     → junta de la rama, Grupo General y Salón de Recuerdos
//     cs.jpg, wie.jpg, comsoc.jpg, cis.jpg, pes.jpg, aes.jpg → en ese capítulo
//     comunidad-alianzas.jpg, innovacion-desarrollo.jpg, marketing-identidad.jpg → en ese comité
//     mini.jpg     → foto normal (sin editar) para las miniaturas cuando
//                    perfil.jpg es un póster con texto
//     poster-<comité>.jpg → póster de esa persona en la página de ese comité
//     linkedin.jpg → foto profesional para las tarjetas de /community
//   Formatos: .jpg .jpeg .png .webp. No hay que tocar ningún .ts.
//
// Miniaturas (photoFor): grupo → mini → perfil (póster) → `photo` de team.ts → iniciales.
// Perfil y páginas de comité (posterFor): poster-<grupo> → grupo → perfil.
// ============================================
import type { ImageMetadata } from "astro";
import { personSlug, type TeamMember } from "./team";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/members/*/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

const byPerson: Record<string, Record<string, ImageMetadata>> = {};
for (const [path, mod] of Object.entries(files)) {
  const m = path.match(/members\/([^/]+)\/([^/.]+)\.[a-z]+$/i);
  if (!m) continue;
  const [, person, place] = m;
  (byPerson[person] ??= {})[place.toLowerCase()] = mod.default;
}

/**
 * Foto de una persona para un grupo concreto.
 * @param where "perfil", "rama" o el slug de un capítulo o comité
 */
export function photoFor(person: TeamMember, where = "perfil"): ImageMetadata | undefined {
  const mine = byPerson[personSlug(person)] ?? {};
  return (where === "perfil" ? undefined : mine[where]) ?? mine.mini ?? mine.perfil ?? person.photo;
}

/** Foto grande (póster de Instagram) para el perfil y las páginas de comité. */
export function posterFor(person: TeamMember, where = "perfil"): ImageMetadata | undefined {
  const mine = byPerson[personSlug(person)] ?? {};
  return mine[`poster-${where}`] ?? mine[where] ?? mine.perfil ?? mine.mini ?? person.photo;
}


/** Foto profesional (LinkedIn) para las tarjetas de /community, si la hay. */
export function linkedinPhoto(person: Pick<TeamMember, "name">): ImageMetadata | undefined {
  return byPerson[personSlug(person)]?.linkedin;
}
