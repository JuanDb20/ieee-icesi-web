// ============================================
// RECONOCIMIENTOS PERSONALES — perfiles de miembros
// ============================================
// Los logros de cada persona salen en su perfil (/community/[persona]).
// Los premios de la RAMA van en awards.ts; aquí van los individuales.
//
// CÓMO AGREGAR UNO:
//   Clave = slug de la persona (su nombre en minúsculas con guiones,
//   ej. "juan-diego-balanta-molina"). Añade un objeto a su lista.
//     - slug, title, issuer, date ("AAAA-MM-DD", "AAAA-MM" o "AAAA"),
//       description; opcional: place, award (slug de awards.ts si es
//       también un premio de la rama, para enlazarlo).
//
// FOTOS:
//   src/assets/members/[persona]/[reconocimiento]/  (.jpg .png .webp)
//   La primera en orden alfabético es la portada (ej. 00-certificado.jpg).
// ============================================
import type { ImageMetadata } from "astro";

export interface Achievement {
  slug: string;
  title: string;
  place?: string;
  issuer: string;
  date: string;
  description: string;
  award?: string;
}

export const achievements: Record<string, Achievement[]> = {
  "juan-diego-balanta-molina": [
    {
      slug: "voluntario-del-ano-2026",
      title: "Voluntario Estudiantil Ejemplar 2026 · IEEE Colombia",
      place: "1.er lugar",
      issuer: "IEEE Sección Colombia · Premio Voluntario Estudiantil Ejemplar",
      date: "2026-12-04",
      description:
        "Primer lugar del Premio Voluntario Estudiantil Ejemplar 2026, entregado en Bogotá, por su trabajo como presidente de la rama.",
      award: "voluntario-del-ano-2026",
    },
    {
      slug: "rnr-2026-mejor-propuesta",
      title: "Premio a la mejor propuesta",
      issuer: "Reunión Nacional de Ramas 2026 · IEEE Colombia",
      date: "2026-09",
      description:
        "Durante una de las charlas de la Reunión Nacional de Ramas 2026, su propuesta fue elegida como la mejor y recibió un premio de participación.",
    },
    {
      slug: "leadership-lab-2026",
      title: "Graduado del Leadership Lab 2026",
      issuer: "Comité de Actividades Estudiantiles (SAC) de IEEE Colombia",
      date: "2026",
      description:
        "Completó el programa de formación en liderazgo Leadership Lab 2026, que prepara a los voluntarios para impulsar el desarrollo de la comunidad IEEE en Colombia.",
    },
    {
      slug: "cs-syp-techx-ambassador-2026",
      title: "IEEE Computer Society SYP TechX Ambassador 2026",
      issuer: "IEEE Computer Society · Students and Young Professionals (SYP)",
      date: "2026-06",
      description:
        "Seleccionado como embajador de TechX 2026, el programa de IEEE Computer Society para estudiantes y jóvenes profesionales, para representarlo y promoverlo.",
    },
    {
      slug: "linxco-2026",
      title: "Hackathon de Innovación Legal LINXCO",
      place: "1.er lugar",
      issuer: "Asociación Cavelier · Legal Hackers Bogotá",
      date: "2026-10-22",
      description:
        "Ganó el primer lugar con su equipo. La hackathon se hizo en la Universidad Icesi y la rama la coorganizó con Legal Hackers Bogotá, consiguiendo patrocinadores y cerca de COP 3 millones en premios.",
    },
    {
      slug: "concurso-legal-tech-cavelier-2026",
      title: "Concurso Nacional de Legal Tech \"Germán Cavelier\"",
      place: "2.º lugar",
      issuer: "Asociación Cavelier del Derecho",
      date: "2026",
      description: "Segundo lugar en el concurso nacional de tecnología legal de la Asociación Cavelier del Derecho.",
    },
  ],
};

const photos = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/members/**/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

/** Fotos de un reconocimiento personal, en orden alfabético. */
export function achievementPhotos(person: string, slug: string): ImageMetadata[] {
  return Object.entries(photos)
    .filter(([path]) => path.includes(`/members/${person}/${slug}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, m]) => m.default);
}
