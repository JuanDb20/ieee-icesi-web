// ============================================
// FECHAS IMPORTANTES DE CADA UNIDAD ORGANIZACIONAL
// ============================================
// Hitos de la rama, sus capítulos y grupos de afinidad. La mayoría
// salen del historial de vTools Officer Reporting (officers.vtools.ieee.org
// → Officer Logs), así que cuando entre una junta nueva o se reabra
// una unidad, agrega el hito aquí, del más antiguo al más reciente.
// Se muestra en /salon-de-recuerdos y en la página de cada capítulo.
// ============================================

export interface Milestone {
  /** "dic. 2014", "2026"… */
  date: string;
  text: string;
  /** Tipo de hito: cambia el punto de la línea de tiempo */
  kind?: "apertura" | "reapertura" | "pausa" | "hito";
}

export interface UnitHistory {
  /** slug de chapters.ts, o "rama" */
  slug: string;
  name: string;
  /** Código de la unidad en IEEE (vTools) */
  code?: string;
  href?: string;
  milestones: Milestone[];
}

export const unitHistories: UnitHistory[] = [
  {
    slug: "rama",
    name: "Rama Estudiantil IEEE Icesi",
    code: "STB02571",
    href: "/salon-de-recuerdos",
    milestones: [
      { date: "feb. 2009", text: "Primer consejero registrado: Andrés Navarro Cadavid." },
      { date: "nov. 2009", text: "Primera presidenta registrada: Ángela García." },
      { date: "may. 2012", text: "Juan Carlos Cuéllar Quiñónez asume como consejero; acompaña a la rama durante diez años." },
      { date: "ago. 2022", text: "Ángela Villota Gómez asume como consejera." },
      { date: "jul. 2023", text: "Mariana Agudelo Salazar asume la presidencia." },
      { date: "ene. 2025", text: "Juan Sebastián Díaz Sánchez asume la presidencia." },
      { date: "nov. 2025", text: "José Luis Jurado Muñoz asume como consejero." },
      { date: "ene. 2026", text: "Juan Diego Balanta Molina asume la presidencia." },
    ],
  },
  {
    slug: "comsoc",
    name: "Communications Society",
    code: "SBC02571A",
    href: "/chapters/comsoc",
    milestones: [
      { date: "dic. 2014", kind: "apertura", text: "Abre el capítulo con Diego Londoño Delgado como presidente y Álvaro Pachón como asesor." },
      { date: "jun. 2016", text: "William Nauffal Vargas asume la presidencia." },
      { date: "jun. 2018", kind: "pausa", text: "Termina la primera etapa del capítulo." },
      { date: "oct. 2024", kind: "reapertura", text: "Se reactiva con Andrés Navarro Cadavid como asesor." },
      { date: "ene. 2025", text: "Sergio Flórez Sanabria asume la presidencia con una junta completa." },
      { date: "ene. 2026", text: "Samuel Barona asume la presidencia." },
    ],
  },
  {
    slug: "wie",
    name: "Women in Engineering",
    code: "SBA02571",
    href: "/chapters/wie",
    milestones: [
      { date: "ene. 2015", kind: "apertura", text: "Primera asesora registrada: Norha M. Villegas (hasta ene. 2017)." },
      { date: "ene. 2025", kind: "reapertura", text: "Mariana Agudelo Salazar asume la presidencia." },
      { date: "feb. 2025", text: "Ángela Villota Gómez asume como asesora." },
      { date: "feb. 2026", text: "Catalina Aguirre Arroyo asume la presidencia." },
    ],
  },
  {
    slug: "cs",
    name: "Computer Society",
    href: "/chapters/cs",
    milestones: [
      { date: "2026", kind: "apertura", text: "Abre el capítulo con Juan Diego Balanta Molina como primer presidente y Norha M. Villegas como primera asesora." },
      { date: "2026", text: "Juan Felipe Aranguren asume como asesor." },
    ],
  },
  {
    slug: "cis",
    name: "Computational Intelligence Society",
    code: "SBC02571C",
    href: "/chapters/cis",
    milestones: [
      { date: "2026", kind: "apertura", text: "Abre el capítulo con Manuela Marín Millán como primera presidenta y Milton Orlando Sarria-Paja como primer asesor." },
      { date: "mar. 2026", text: "Se completa la junta: vicepresidencia, secretaría y, desde abril, tesorería." },
    ],
  },
];

export const historyOf = (slug: string) => unitHistories.find((u) => u.slug === slug);
