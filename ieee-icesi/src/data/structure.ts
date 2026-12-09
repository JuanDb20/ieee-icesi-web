// ============================================
// ESTRUCTURA DE LA RAMA — IEEE ICESI
// ============================================
// Cómo está organizada la rama (lo usan /estructura, /grupo-general,
// las páginas de capítulo y el Salón de Recuerdos):
//
//   IEEE ICESI = todos los voluntarios.
//   ├─ Grupo General: la puerta de entrada. Coopera con todas las áreas
//   │  y se organiza en comités. Su junta es la misma de la rama
//   │  (presidente, vicepresidente, secretario, tesorero y webmaster).
//   ├─ Capítulos técnicos (ComSoc, CS, CIS… ) → chapters.ts, kind "capitulo"
//   └─ Grupos de afinidad (WIE)               → chapters.ts, kind "afinidad"
//
//   Junta Directiva de la Rama = junta del Grupo General
//                               + presidentes de capítulos y grupos de afinidad.
//   Comité Extendido = Junta Directiva de la Rama
//                      + secretarios y tesoreros de todos los grupos.
//                      Solo se convoca en situaciones extraordinarias.
//
// Los cargos de cada persona se escriben en team.ts. Aquí solo van
// los consejeros/asesores (profesores) y las reglas para armar juntas.
// ============================================
import type { ImageMetadata } from "astro";
import { team, roleIn, belongsTo, personSlug, type TeamMember } from "./team";
import { chapters } from "./chapters";
import { photoFor } from "./photos";

export const GENERAL_GROUP = {
  slug: "grupo-general",
  name: "Grupo General",
  tagline: "La puerta de entrada a IEEE Icesi.",
  description:
    "Es por donde entran casi todos los voluntarios de la rama. Trabaja de la mano con todos los capítulos y grupos de afinidad, y se organiza en tres comités: Comunidad y Alianzas, Innovación y Desarrollo, y Marketing e Identidad.",
};

/** Consejeros (counselors) y asesores (advisors): profesores que acompañan cada unidad. */
export interface Advisor {
  /** "rama" o el slug del capítulo/grupo en chapters.ts */
  unit: string;
  name: string;
  role: string;
  photo?: ImageMetadata;
  /** Descripción breve, tomada de perfiles públicos y oficiales. */
  bio?: string;
  /** Perfil profesional público (fuente de la descripción). */
  url?: string;
}

// Tomados de los cargos registrados en IEEE (OU Analytics, dic 2026).
export const advisors: Advisor[] = [
  {
    unit: "rama",
    name: "José Luis Jurado Muñoz",
    role: "Consejero de la rama",
    bio: "Doctor y director del programa de Ingeniería de Sistemas de la Universidad Icesi. Acompaña a la rama como consejero desde noviembre de 2025.",
  },
  {
    unit: "comsoc",
    name: "Andrés Navarro Cadavid",
    role: "Asesor",
    bio: "Ingeniero electrónico y doctor en Telecomunicaciones (Universitat Politècnica de València). Profesor titular de Icesi y director del grupo de investigación i2t. IEEE Senior Member, experto de la UIT en gestión del espectro y director regional de IEEE ComSoc para Latinoamérica (2022-2023).",
    url: "https://la.regions.comsoc.org/biographies/andres-navarro-cadavid/",
  },
  {
    unit: "cs",
    name: "Norha M. Villegas",
    role: "Asesora",
    bio: "Ingeniera de software de Icesi y doctora en Ciencias de la Computación (University of Victoria, Canadá). Fue decana de la Facultad Barberi de Ingeniería de Icesi y la primera mujer en Colombia en ser IEEE Senior Member. Hoy dirige el programa de Ingeniería de Software de la University of Victoria.",
    url: "https://www.uvic.ca/ecs/software/research/our-researchers/villegas-norha-m.php",
  },
  { unit: "cis", name: "Milton Orlando Sarria-Paja", role: "Asesor" },
  { unit: "wie", name: "Angela Villota", role: "Asesora" },
];

export interface BoardSeat {
  person: TeamMember;
  role: string;
  /** La foto que eligió para ESTE grupo (ver photos.ts). */
  photo?: ImageMetadata;
  unit: string; // "rama" o slug del capítulo
  href: string; // perfil
}

const ORDER = ["presiden", "vicepresiden", "secretari", "tesorer", "webmaster", "líder", "lider", "event"];
const rank = (role: string) => {
  const i = ORDER.findIndex((k) => role.toLowerCase().startsWith(k));
  return i === -1 ? ORDER.length : i;
};
const bySeat = (a: BoardSeat, b: BoardSeat) => rank(a.role) - rank(b.role);
const seat = (person: TeamMember, role: string, unit: string): BoardSeat => ({
  person,
  role,
  photo: photoFor(person, unit),
  unit,
  href: `/community/${personSlug(person)}`,
});

/** Junta del Grupo General = cargos de la rama (board: true en team.ts). */
export function generalBoard(): BoardSeat[] {
  return team
    .filter((p) => p.board)
    .map((p) => seat(p, p.role, "rama"))
    .sort(bySeat);
}

/** Junta de un capítulo o grupo de afinidad: quien tenga cargo en él. */
export function unitBoard(unit: string): BoardSeat[] {
  return team
    .filter((p) => belongsTo(p.chapters, unit) && roleIn(p.chapters, unit) !== "Miembro")
    .map((p) => seat(p, roleIn(p.chapters, unit), unit))
    .sort(bySeat);
}

/** Todos los integrantes de un capítulo: primero quienes tienen cargo (en orden), luego el resto. */
export function unitMembers(unit: string): BoardSeat[] {
  const rk = (r: string) => (r === "Miembro" ? 99 : rank(r));
  return team
    .filter((p) => belongsTo(p.chapters, unit))
    .map((p) => seat(p, roleIn(p.chapters, unit), unit))
    .sort((a, b) => rk(a.role) - rk(b.role) || a.person.name.localeCompare(b.person.name, "es"));
}

/** Junta Directiva de la Rama = junta del Grupo General + presidentes de cada unidad. */
export function branchBoard(): BoardSeat[] {
  const presidents = chapters
    .filter((c) => c.status === "activo")
    .flatMap((c) =>
      unitBoard(c.slug)
        .filter((s) => rank(s.role) === 0)
        .map((s) => ({ ...s, role: `${s.role} de ${c.name}` })),
    );
  return mergeSeats([...generalBoard(), ...presidents]);
}

/** Si alguien tiene dos cargos (ej. presidente de la rama y de CS), sale una vez con ambos. */
function mergeSeats(list: BoardSeat[]): BoardSeat[] {
  const out: BoardSeat[] = [];
  for (const s of list) {
    const prev = out.find((o) => o.person === s.person);
    if (prev) prev.role = `${prev.role} · ${s.role}`;
    else out.push({ ...s });
  }
  return out;
}

/** Comité Extendido = Junta de la Rama + secretarios y tesoreros de todos los grupos. */
export function extendedCommittee(): BoardSeat[] {
  const extra = chapters.flatMap((c) =>
    unitBoard(c.slug)
      .filter((s) => rank(s.role) === 2 || rank(s.role) === 3)
      .map((s) => ({ ...s, role: `${s.role} de ${c.name}` })),
  );
  return mergeSeats([...branchBoard(), ...extra]);
}

export function advisorsOf(unit: string): Advisor[] {
  return advisors.filter((a) => a.unit === unit);
}

/** Iniciales y color estable para quien no tiene foto. */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
const AVATAR = [
  ["#00629b", "#01a499"],
  ["#0118ab", "#005da4"],
  ["#01a499", "#028473"],
  ["#5353ee", "#0118ab"],
];
export function avatarColors(key: string): [string, string] {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return AVATAR[h % AVATAR.length] as [string, string];
}
