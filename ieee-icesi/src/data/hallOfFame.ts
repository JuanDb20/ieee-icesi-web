// src/data/hallOfFame.ts
// Hall of Fame de IEEE Icesi: personas que dejaron una huella indiscutible.
//
// REGLAS FIJAS (además de las que definan los estatutos):
//   1. El primer consejero o asesor de cada capítulo o grupo de afinidad,
//      quien dio el sí para abrirlo, tiene su lugar en el Hall of Fame.
//   2. También el primer presidente de cada capítulo o grupo de afinidad.
//
// Para agregar a alguien: copia una entrada. `advisorSlug` enlaza a
// /consejeros/<slug>; `memberSlug` a /community/<slug>.

export interface HallOfFamer {
  name: string;
  /** Por qué está aquí, en una línea */
  title: string;
  /** Unidad (slug de chapters.ts) */
  unit: string;
  reason: "primer-consejero" | "primer-presidente" | "estatutos";
  since: string;
  note?: string;
  advisorSlug?: string;
  memberSlug?: string;
}

export const HOF_RULES = [
  "El primer consejero o asesor de cada capítulo y grupo de afinidad: la persona que dio el sí para abrirlo.",
  "El primer presidente de cada capítulo y grupo de afinidad.",
];

export const hallOfFame: HallOfFamer[] = [
  {
    name: "Norha M. Villegas",
    title: "Primera asesora de IEEE Computer Society Icesi",
    unit: "cs",
    reason: "primer-consejero",
    since: "2026",
    note: "Dio el sí para abrir el capítulo de Computer Society en la Universidad Icesi.",
    advisorSlug: "norha-m-villegas",
  },
  {
    name: "Milton Orlando Sarria-Paja",
    title: "Primer asesor de IEEE Computational Intelligence Society Icesi",
    unit: "cis",
    reason: "primer-consejero",
    since: "2026",
    note: "Dio el sí para abrir el capítulo de CIS en la Universidad Icesi.",
    advisorSlug: "milton-orlando-sarria-paja",
  },
  {
    name: "Ángela Villota Gómez",
    title: "Primera asesora de IEEE Women in Engineering Icesi",
    unit: "wie",
    reason: "primer-consejero",
    since: "2026",
    note: "Dio el sí para abrir el grupo de afinidad WIE en la Universidad Icesi.",
    advisorSlug: "angela-villota",
  },
  {
    name: "Juan Diego Balanta Molina",
    title: "Primer presidente de IEEE Computer Society Icesi",
    unit: "cs",
    reason: "primer-presidente",
    since: "2026",
    memberSlug: "juan-diego-balanta-molina",
  },
  {
    name: "Mariana Agudelo Salazar",
    title: "Primera presidenta de IEEE Women in Engineering Icesi",
    unit: "wie",
    reason: "primer-presidente",
    since: "2026",
  },
];

/** ¿Está esta persona en el Hall of Fame? (por slug de consejero o de miembro) */
export function inHallOfFame(slug: string): boolean {
  return hallOfFame.some((h) => h.advisorSlug === slug || h.memberSlug === slug);
}
