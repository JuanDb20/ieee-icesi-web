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
import marianaPhoto from "../assets/images/hall-of-fame/mariana-agudelo-salazar.jpg";
import sebastianPhoto from "../assets/history/juan-sebastian-diaz-sanchez.jpg";
import geoffreyPhoto from "../assets/history/geoffrey-pasaje-vidal.jpg";
import ronyPhoto from "../assets/history/rony-ordonez.jpg";
import juanJosePhoto from "../assets/history/juan-jose-diaz-parra.jpg";
import vanessaPhoto from "../assets/history/vanessa-sanchez-morales.jpg";
const JUANJO = { name: "Juan José Díaz Parra", photo: juanJosePhoto, href: "https://www.linkedin.com/in/juan-josediaz-parra/" };
const VANESSA = { name: "Vanessa Sánchez Morales", photo: vanessaPhoto, href: "https://www.linkedin.com/in/vanessa-s%C3%A1nchez-morales/" };

export interface HistorySeat {
  role: string;
  name: string;
  photo?: ImageMetadata;
  /** Desde cuándo, si no fue todo el periodo (ej. "desde nov. de 2025"). */
  note?: string;
  /** Enlace externo (LinkedIn) para quien ya no está en la rama */
  href?: string;
}

export interface TermUnit {
  /** Nombre que se muestra (ej. "Computer Society") */
  name: string;
  /** slug del capítulo (chapters.ts) o del comité, para enlazar su página */
  href?: string;
  officers: HistorySeat[];
  counselors?: HistorySeat[];
}

export interface Term {
  period: string;
  officers: HistorySeat[];
  counselors: HistorySeat[];
  /** Juntas del Grupo General, capítulos y grupos de afinidad en ese periodo */
  units?: TermUnit[];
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
    counselors: [{ role: "Consejero", name: "José Luis Jurado Muñoz" }],
    units: [
      {
        name: "Computer Society",
        href: "/chapters/cs",
        officers: [
          { role: "Presidente", name: "Juan Diego Balanta Molina" },
          { role: "WebMaster", name: "Maria Juliana Marin Shek" },
        ],
        counselors: [{ role: "Asesor", name: "Juan Felipe Aranguren" }],
      },
      {
        name: "Communications Society",
        href: "/chapters/comsoc",
        officers: [
          { role: "Presidente", name: "Samuel Barona" },
          { role: "Vicepresidenta", name: "Maria Juliana Marin Shek" },
        ],
        counselors: [{ role: "Asesor", name: "Andrés Navarro Cadavid" }],
      },
      {
        name: "Computational Intelligence Society",
        href: "/chapters/cis",
        officers: [{ role: "Presidenta", name: "Manuela Marín Millán" }],
        counselors: [{ role: "Asesor", name: "Milton Orlando Sarria-Paja" }],
      },
      {
        name: "Power & Energy Society",
        href: "/chapters/pes",
        officers: [{ role: "Presidenta", name: "Sara Sofía Bedoya" }],
      },
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [
          { role: "Presidenta", name: "Catalina Aguirre Arroyo" },
          { role: "Vicepresidenta", name: "Diana Isabella Ramírez Caracas" },
          { role: "Tesorera", name: "Natalia Delgado" },
          { role: "WebMaster", name: "Maria Juliana Marin Shek" },
        ],
        counselors: [{ role: "Asesora", name: "Ángela Villota Gómez" }],
      },
    ],
  },
  {
    period: "2025",
    officers: [
      {
        role: "Presidente",
        name: "Juan Sebastián Díaz Sánchez",
        photo: sebastianPhoto,
        note: "ene. – nov. 2025",
        href: "https://www.linkedin.com/in/sebastiandiaz-sanchez/",
      },
      {
        role: "Vicepresidente",
        name: "Geoffrey Pasaje Vidal",
        photo: geoffreyPhoto,
        href: "https://www.linkedin.com/in/geoffreypasaje-data-engineersoftware-engineer/",
      },
      { role: "Secretaria", ...VANESSA },
      { role: "Tesorero", ...JUANJO },
      {
        role: "Webmaster",
        name: "Rony Ordoñez",
        photo: ronyPhoto,
        href: "https://www.linkedin.com/in/ronyoz/",
      },
    ],
    counselors: [{ role: "Consejero", name: "José Luis Jurado Muñoz" }],
    units: [
      {
        name: "Women in Engineering",
        href: "/chapters/wie",
        officers: [
          { role: "Presidenta", name: "Mariana Agudelo Salazar", photo: marianaPhoto, href: "https://www.linkedin.com/in/marianaagudelos/" },
          { role: "Vicepresidenta", ...VANESSA },
        ],
        counselors: [{ role: "Asesora", name: "Ángela Villota Gómez" }],
      },
    ],
  },
  {
    period: "2023–2024",
    officers: [
      {
        role: "Presidenta",
        name: "Mariana Agudelo Salazar",
        photo: marianaPhoto,
        note: "sept. 2023 – dic. 2024",
        href: "https://www.linkedin.com/in/marianaagudelos/",
      },
      { role: "Vicepresidenta", ...VANESSA },
      { role: "Tesorero", ...JUANJO, note: "desde ago. 2024" },
    ],
    counselors: [{ role: "Consejera", name: "Ángela Villota Gómez" }],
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
  return terms.flatMap((t) => [
    ...[...t.officers, ...t.counselors]
      .filter((s) => norm(s.name) === norm(name))
      .map((s) => ({ role: s.role, period: t.period })),
    ...(t.units ?? []).flatMap((u) =>
      [...u.officers, ...(u.counselors ?? [])]
        .filter((s) => norm(s.name) === norm(name))
        .map((s) => ({ role: `${s.role} · ${u.name}`, period: t.period })),
    ),
  ]);
}
