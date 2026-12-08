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
//   Formatos: .jpg .jpeg .png .webp. No hay que tocar ningún .ts.
//
// Si no hay foto para ese grupo se usa: perfil → la `photo` de team.ts → iniciales.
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
  return mine[where] ?? mine.perfil ?? person.photo;
}
