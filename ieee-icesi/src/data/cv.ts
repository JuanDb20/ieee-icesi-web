// src/data/cv.ts
// ============================================
// HOJA DE VIDA DE CADA MIEMBRO — IEEE ICESI
// ============================================
// Se muestra en el perfil (/community/<slug>) en la sección "Hoja de vida".
// Cada bloque aparece solo si tiene datos; si la persona no tiene entrada
// aquí, la sección no se muestra.
//
// ⚠️ Ley 1581 de 2012: publica solo lo que la persona llenó en el
// formulario Y con la casilla de autorización marcada. Nunca correos,
// teléfonos, documentos ni números de membresía IEEE.
//
// CÓMO AGREGAR UNA:
//   1. La clave es el slug del perfil (la parte final de la URL),
//      ej. "juan-diego-balanta-molina".
//   2. Copia el ejemplo de abajo y llena lo que haya; borra lo que no.
//   3. PDF opcional: guarda el archivo como public/cv/<slug>.pdf y pon pdf: true.
// ============================================

export interface CV {
  /** 2–3 líneas: perfil profesional */
  resumen?: string;
  formacion?: { titulo: string; lugar: string; periodo?: string }[];
  experiencia?: { cargo: string; lugar: string; periodo?: string; detalle?: string }[];
  proyectos?: { nombre: string; detalle?: string; url?: string }[];
  certificaciones?: { nombre: string; emisor?: string; anio?: string }[];
  habilidades?: string[];
  idiomas?: { idioma: string; nivel: string }[];
  /** true si existe public/cv/<slug>.pdf */
  pdf?: boolean;
  /** Fecha de la última actualización, ej. "2026-12" */
  actualizado?: string;
}

/*
EJEMPLO (copiar dentro de `cvs`):
  "nombre-del-miembro": {
    resumen: "Estudiante de Ingeniería de Sistemas interesada en datos y desarrollo web.",
    formacion: [{ titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2023 – hoy" }],
    experiencia: [{ cargo: "Monitora académica", lugar: "Universidad Icesi", periodo: "2025 – hoy", detalle: "Cálculo I" }],
    proyectos: [{ nombre: "App de eventos", detalle: "Next.js + Supabase", url: "https://github.com/…" }],
    certificaciones: [{ nombre: "AWS Cloud Practitioner", emisor: "AWS", anio: "2026" }],
    habilidades: ["Python", "SQL", "React"],
    idiomas: [{ idioma: "Inglés", nivel: "B2" }],
    pdf: false,
    actualizado: "2026-12",
  },
*/

export const cvs: Record<string, CV> = {};

export function cvOf(slug: string): CV | undefined {
  const cv = cvs[slug];
  if (!cv) return undefined;
  const has =
    cv.resumen || cv.pdf || [cv.formacion, cv.experiencia, cv.proyectos, cv.certificaciones, cv.habilidades, cv.idiomas].some((l) => l?.length);
  return has ? cv : undefined;
}
