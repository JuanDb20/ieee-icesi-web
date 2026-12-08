// ============================================
// SALÓN DE RECUERDOS DE DIRECTIVOS — IEEE ICESI
// ============================================
// Todas las juntas directivas de la rama (presidente, vicepresidente,
// secretario, tesorero y webmaster) y los consejeros, periodo por periodo.
// Se muestra en /salon-de-recuerdos.
//
// A diferencia de team.ts (el equipo de HOY), esto es historia: cuando
// cambie la junta, NO se borra nada; se agrega un periodo nuevo arriba.
//
// CÓMO AGREGAR UN PERIODO:
//   { period: "2025", officers: [{ role: "Presidente", name: "..." }, ...],
//     counselors: [{ role: "Consejero", name: "..." }] }
//   Si la persona sigue en team.ts, escribe su nombre igual que allá:
//   así se usa su foto y se enlaza su perfil. Si ya no está, puedes poner
//   su foto en src/assets/history/ e importarla en `photo`.
// ============================================
import type { ImageMetadata } from "astro";

export interface HistorySeat {
  role: string;
  name: string;
  photo?: ImageMetadata;
  /** Desde cuándo, si no fue todo el periodo (ej. "desde nov. de 2025"). */
  note?: string;
}

export interface Term {
  period: string;
  officers: HistorySeat[];
  counselors: HistorySeat[];
}

export const terms: Term[] = [
  {
    period: "2026",
    officers: [
      { role: "Presidente", name: "Juan Diego Balanta Molina" },
      { role: "Vicepresidenta", name: "Laura Fernández Arango" },
      { role: "Secretario", name: "Alejandro Osejo Ochoa" },
      { role: "Tesorero", name: "Alejandro Londoño" },
      { role: "WebMaster", name: "Maria Juliana Marin Shek" },
    ],
    counselors: [{ role: "Consejero", name: "José Luis Jurado Muñoz", note: "desde nov. de 2025" }],
  },
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

/** Cargos directivos que ha tenido una persona, del más reciente al más antiguo. */
export function directivesOf(name: string): { role: string; period: string }[] {
  return terms.flatMap((t) =>
    [...t.officers, ...t.counselors]
      .filter((s) => norm(s.name) === norm(name))
      .map((s) => ({ role: s.role, period: t.period })),
  );
}
