// src/data/hallOfFame.ts
// Hall of Fame de IEEE Icesi: personas que dejaron una huella indiscutible.
//
// Cada persona tiene UNA entrada y puede tener VARIAS razones (reasons).
// Para reconocer algo nuevo a alguien que ya está, agrega otra razón a su
// lista; para sumar a alguien, copia una entrada.
//
// Las CATEGORÍAS están abajo (HOF_CATEGORIES). Las que tienen `rule`
// son reglas fijas (entran automáticamente); las demás se otorgan según
// lo que definan los estatutos. Para crear una categoría nueva, agrégala
// ahí y úsala en `reasons`.

import marianaPhoto from "../assets/images/hall-of-fame/mariana-agudelo-salazar.jpg";

export type HofCategory =
  | "primer-consejero"
  | "primer-presidente"
  | "fundacion"
  | "logros"
  | "trayectoria"
  | "servicio";

export interface HofCategoryInfo {
  label: string;
  /** Qué reconoce, en una línea (se muestra como pie de la categoría) */
  description: string;
  /** Si existe, es una regla fija y se publica en "¿Quién entra?" */
  rule?: string;
  icon: string;
}

export const HOF_CATEGORIES: Record<HofCategory, HofCategoryInfo> = {
  "primer-consejero": {
    label: "Primer consejero",
    description: "Dio el sí para abrir un capítulo o grupo de afinidad.",
    rule: "El primer consejero o asesor de cada capítulo y grupo de afinidad: la persona que dio el sí para abrirlo.",
    icon: "🎓",
  },
  "primer-presidente": {
    label: "Primer presidente",
    description: "Lideró por primera vez un capítulo o grupo de afinidad.",
    rule: "El primer presidente de cada capítulo y grupo de afinidad.",
    icon: "🚩",
  },
  fundacion: {
    label: "Fundación",
    description: "Abrió caminos: fundó la rama, un capítulo, un comité o un programa.",
    icon: "🧱",
  },
  logros: {
    label: "Logros y reconocimientos",
    description: "Llevó a la rama a otro nivel con premios y reconocimientos.",
    icon: "🏆",
  },
  trayectoria: {
    label: "Trayectoria",
    description: "Años de compromiso sostenido con la rama.",
    icon: "⏳",
  },
  servicio: {
    label: "Servicio excepcional",
    description: "Un aporte que marcó a la comunidad: un evento, un proyecto, una crisis superada.",
    icon: "✦",
  },
};

export interface HofReason {
  category: HofCategory;
  /** Título corto, p. ej. "Primera asesora de IEEE WIE Icesi" */
  title: string;
  /** Slug de chapters.ts si la razón es de una unidad */
  unit?: string;
  year: string;
  /** Una o dos líneas que cuentan la historia */
  detail?: string;
}

export interface HallOfFamer {
  name: string;
  reasons: HofReason[];
  /** /consejeros/<slug> */
  advisorSlug?: string;
  /** /community/<slug> */
  memberSlug?: string;
  /** Para quien ya no está en la rama: foto, cargo actual y enlace externo */
  photo?: ImageMetadata;
  now?: string;
  url?: string;
}

export const hallOfFame: HallOfFamer[] = [
  {
    name: "Norha M. Villegas",
    advisorSlug: "norha-m-villegas",
    reasons: [
      {
        category: "primer-consejero",
        title: "Primera asesora de IEEE Computer Society Icesi",
        unit: "cs",
        year: "2026",
        detail: "Dio el sí para abrir el capítulo de Computer Society en la Universidad Icesi.",
      },
    ],
  },
  {
    name: "Milton Orlando Sarria-Paja",
    advisorSlug: "milton-orlando-sarria-paja",
    reasons: [
      {
        category: "primer-consejero",
        title: "Primer asesor de IEEE Computational Intelligence Society Icesi",
        unit: "cis",
        year: "2026",
        detail: "Dio el sí para abrir el capítulo de CIS en la Universidad Icesi.",
      },
    ],
  },
  {
    name: "Ángela Villota Gómez",
    advisorSlug: "angela-villota",
    reasons: [
      {
        category: "primer-consejero",
        title: "Primera asesora de IEEE Women in Engineering Icesi",
        unit: "wie",
        year: "2026",
        detail: "Dio el sí para abrir el grupo de afinidad WIE en la Universidad Icesi.",
      },
    ],
  },
  {
    name: "Juan Diego Balanta Molina",
    memberSlug: "juan-diego-balanta-molina",
    reasons: [
      { category: "primer-presidente", title: "Primer presidente de IEEE Computer Society Icesi", unit: "cs", year: "2026" },
    ],
  },
  {
    name: "Mariana Agudelo Salazar",
    photo: marianaPhoto,
    now: "Ingeniería de Sistemas y Diseño de Medios Interactivos · Universidad Icesi",
    url: "https://www.linkedin.com/in/marianaagudelos/",
    reasons: [
      { category: "primer-presidente", title: "Primera presidenta de IEEE Women in Engineering Icesi", unit: "wie", year: "2025" },
    ],
  },
  {
    name: "Álvaro Pachón",
    reasons: [
      {
        category: "primer-consejero",
        title: "Primer asesor de IEEE Communications Society Icesi",
        unit: "comsoc",
        year: "2014",
        detail: "Asesor del capítulo de ComSoc desde su apertura en diciembre de 2014 hasta 2018.",
      },
    ],
  },
  {
    name: "Diego Londoño Delgado",
    reasons: [
      {
        category: "primer-presidente",
        title: "Primer presidente de IEEE Communications Society Icesi",
        unit: "comsoc",
        year: "2014",
        detail: "Presidió el capítulo de ComSoc de diciembre de 2014 a mayo de 2016.",
      },
    ],
  },
];

/** Reglas fijas publicadas (las categorías que tienen `rule`). */
export const HOF_RULES = Object.values(HOF_CATEGORIES)
  .map((c) => c.rule)
  .filter(Boolean) as string[];

/** ¿Está esta persona en el Hall of Fame? (por slug de consejero o de miembro) */
export function inHallOfFame(slug: string): boolean {
  return hallOfFame.some((h) => h.advisorSlug === slug || h.memberSlug === slug);
}
