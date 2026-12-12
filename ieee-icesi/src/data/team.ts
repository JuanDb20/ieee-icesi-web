/**
 * DATOS DEL EQUIPO — IEEE ICESI
 * UNA sola lista de personas + etiquetas de pertenencia. Una persona
 * puede estar en la junta, en varios capítulos y varios comités a la vez,
 * sin duplicar sus datos. La página filtra/agrupa según estas etiquetas.
 * Guardar como: src/data/team.ts
 *
 * ─────────────────────────────────────────────────────────────
 * CÓMO AGREGAR UNA PERSONA:
 *   1. Foto en src/assets/images/members/ (Astro la optimiza).
 *      Impórtala arriba y úsala en el campo `photo`.
 *      Si no hay foto, deja `photo` sin poner: la página muestra
 *      un avatar con las iniciales (no una imagen rota).
 *   2. Añade un objeto a `team` con un `id` único (ej. "jperez-2026").
 *   3. Marca sus pertenencias:
 *        board: true            → aparece en Junta directiva
 *        chapters: ["wie","cs"] → aparece en esos capítulos
 *        committees: ["eventos"]→ aparece en esos comités
 *      Puede tener varias a la vez, o ninguna (saldría solo en "Todos").
 *
 *      El campo `role` es el cargo EN LA RAMA y solo se muestra en la
 *      Junta directiva. Dentro de un capítulo o comité aparece "Miembro",
 *      salvo que declares ahí un cargo propio:
 *        chapters: [{ slug: "wie", role: "Coordinadora" }]
 *      Así la presidenta de la rama no sale como "Presidenta" en un
 *      comité que no preside.
 *   4. Slugs de capítulos (de chapters.ts): pes, comsoc, wie, cs, cis, aes
 *   5. Slugs de comités (los 4 de `committees`, abajo):
 *        eventos, comunicaciones, logistica, proyectos
 *
 *   ⚠️ OJO: `chapters` y `committees` son listas distintas y NO se mezclan.
 *      Un slug de capítulo puesto dentro de `committees` no da error:
 *      simplemente se ignora y la persona no aparece en ese capítulo.
 * ─────────────────────────────────────────────────────────────
 *
 * By: Majumashe - WebMaster 2026
 */

import type { ImageMetadata } from "astro";

// ── Fotos de la junta directiva (src/assets/images/members) ──
// Foto de la sesión del Grupo General 2026 (la editada anterior: members/presi.jpeg)
import presiPhoto from "../assets/images/members/juan-diego-balanta-molina/mini.jpg";
import vicePhoto from "../assets/images/members/vice.png";
import secrePhoto from "../assets/images/members/secre.png";
import treasPhoto from "../assets/images/members/treas.png";
import webPhoto from "../assets/images/members/web.png";

/**
 * PERTENENCIA a un capítulo o comité.
 *
 * Dos formas de escribirla:
 *   "wie"                              → es miembro, sin cargo especial
 *   { slug: "wie", role: "Coordinadora" } → tiene un cargo DENTRO de WIE
 *
 * Existe porque el cargo depende del grupo: la presidenta de la rama
 * puede ser solo miembro del Comité de Eventos, y mostrarla ahí como
 * "Presidenta" haría creer que preside ese comité.
 */
export type Membership = string | { slug: string; role: string };

export interface TeamMember {
  id: string; // identificador único e invisible (buscar/editar/borrar fácil)
  name: string;
  role: string; // cargo EN LA RAMA (el que se muestra en Junta directiva)
  photo?: ImageMetadata; // imagen importada de src/assets (opcional → avatar de iniciales)
  linkedin?: string;

  // ── Perfil (página /community/[slug]) ──
  // Todo es opcional: lo que no esté, no se muestra. Se llena con lo que
  // cada persona responde en el formulario de perfil (ver docs/formulario-perfiles.md).
  // Antes de publicar foto y datos de alguien, debe haber dado su autorización.
  bio?: string; // 2-4 frases en primera persona
  career?: string; // ej. "Ingeniería de Sistemas"
  semester?: number; // semestre que cursa
  instagram?: string; // URL completa
  github?: string; // URL completa
  website?: string; // URL completa
  /** false = miembro IEEE que ya no participa como voluntario (p. ej. ya es profesional). */
  volunteer?: boolean;
  /** ¿Tiene membresía IEEE activa? Solo muestra la insignia, nunca el número. */
  ieeeMember?: boolean;

  // ── Pertenencias (una persona puede tener varias) ──
  board?: boolean; // ¿junta directiva?
  chapters?: Membership[]; // ["wie"] o [{ slug: "wie", role: "Coordinadora" }]
  committees?: Membership[]; // ["marketing-identidad"] o [{ slug: "marketing-identidad", role: "Líder" }]
}

// ── Utilidades para leer las pertenencias ──
// Las usa community.astro; se exportan aquí para que la forma del dato
// y la manera de leerlo vivan en el mismo archivo.

/** "Juan Diego Balanta Molina" → "juan-diego-balanta-molina" (URL del perfil). */
export function personSlug(p: Pick<TeamMember, "name">): string {
  return p.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function findPerson(slug: string): TeamMember | undefined {
  return team.find((p) => personSlug(p) === slug);
}

/** Slug de una pertenencia, venga como cadena o como objeto. */
export function membershipSlug(m: Membership): string {
  return typeof m === "string" ? m : m.slug;
}

/** ¿La persona pertenece a ese capítulo/comité? */
export function belongsTo(list: Membership[] | undefined, slug: string): boolean {
  return Boolean(list?.some((m) => membershipSlug(m) === slug));
}

/**
 * Cargo de la persona DENTRO de ese capítulo/comité.
 * Si no se declaró ninguno, "Miembro" (nunca el cargo de la rama:
 * ese es justo el que confunde fuera de la junta).
 */
export function roleIn(list: Membership[] | undefined, slug: string): string {
  const m = list?.find((x) => membershipSlug(x) === slug);
  return m && typeof m !== "string" ? m.role : "Miembro";
}

/**
 * COMITÉS de la rama. Ajusta esta lista cuando los definan.
 * (Los capítulos ya viven en chapters.ts)
 */
export const committees = [
  // Comités del Grupo General (como están organizados en el Drive de la rama).
  { slug: "comunidad-alianzas", name: "Comité de Comunidad y Alianzas" },
  { slug: "innovacion-desarrollo", name: "Comité de Innovación y Desarrollo" },
  { slug: "marketing-identidad", name: "Comité de Marketing e Identidad" },
];

/**
 * EQUIPO — una sola lista con todas las personas.
 * (La junta ya tiene sus fotos reales; el resto son datos de ejemplo)
 */
export const team: TeamMember[] = [
  // ── Junta directiva (algunos además en capítulos/comités) ──
  {
    id: "presidente-2026",
    name: "Juan Diego Balanta Molina",
    role: "Presidente",
    photo: presiPhoto,
    linkedin: "https://www.linkedin.com/in/juan-diego-balanta-molina-707a1925b/",
    career: "Ingeniería de Sistemas",
    ieeeMember: true,
    board: true,
    committees: ["innovacion-desarrollo"],
    chapters: [{ slug: "cs", role: "Presidente" }, "comsoc", "pes", "wie", "cis"],
  },
  {
    id: "vicepresidente-2026",
    name: "Laura Fernández Arango",
    career: "Ingeniería Industrial",
    role: "Vicepresidenta",
    photo: vicePhoto,
    linkedin: "https://www.linkedin.com/in/laura-fernandez-2354823a7/",
    board: true,
    chapters: ["wie"],
  },
  {
    id: "secretario-2026",
    name: "Alejandro Osejo Ochoa",
    career: "Ingeniería de Sistemas",
    role: "Secretario",
    photo: secrePhoto,
    linkedin: "https://www.linkedin.com/in/aosejo/",
    board: true,
    chapters: ["cs"],
    ieeeMember: true,
  },
  {
    id: "tesorero-2026",
    name: "Alejandro Londoño",
    career: "Ingeniería de Sistemas",
    role: "Tesorero",
    photo: treasPhoto,
    linkedin: "https://www.linkedin.com/in/alejandro-londo%C3%B1o-berm%C3%BAdez/",
    board: true,
    chapters: ["cs"],
  },
  {
    id: "webmaster-2026",
    name: "Maria Juliana Marin Shek",
    career: "Ingeniería de Sistemas",
    role: "WebMaster",
    photo: webPhoto,
    linkedin: "https://www.linkedin.com/in/maria-juliana-marin-shek/",
    board: true,
    chapters: [
      { slug: "comsoc", role: "Vicepresidenta" },
      { slug: "wie", role: "WebMaster" },
      { slug: "cs", role: "WebMaster" },
    ],
    committees: [{ slug: "marketing-identidad", role: "WebMaster" }],
    ieeeMember: true,
  },

  // ── Coordinadores de capítulos ──

  // ── Miembros de comités ──

  // ── Miembros de la rama ──────────────────────────────────────
  // Tomados del reporte de membresías de IEEE (agosto de 2026).
  // SOLO el nombre: el reporte trae correos, direcciones y teléfonos que
  // no deben salir en una web pública.
  // Aún falta asignarles capítulo: cuando se sepa, se añade
  //   chapters: ["cs"]   o   chapters: [{ slug: "cs", role: "..." }]
  // y dejan de aparecer en "Miembros de la rama" para salir en su capítulo.
  {
    id: "jennifer-castro",
    name: "Jennifer Castro",
    career: "Ingeniería de Sistemas",
    role: "Miembro",
    chapters: ["aes", "cis", "wie"],
    ieeeMember: true,
  },
  {
    id: "david-esteban-dulce",
    name: "David Esteban Dulce",
    career: "Ingeniería Telemática",
    linkedin: "https://www.linkedin.com/in/david-dulce/",
    website: "https://ddulce.app",
    role: "Miembro",
    chapters: ["comsoc", "wie"],
    ieeeMember: true,
  },
  {
    id: "nicolas-javier-salazar-echeverry",
    name: "Nicolás Javier Salazar Echeverry",
    volunteer: false,
    role: "Miembro",
    chapters: ["comsoc"],
  },
  {
    id: "isabella-hernandez",
    name: "Isabella Hernández",
    role: "Miembro",
    chapters: ["wie"],
    ieeeMember: true,
  },
  {
    id: "felipe-rojas-prado",
    name: "Felipe Rojas Prado",
    role: "Miembro",
    chapters: ["comsoc"],
    ieeeMember: true,
  },
  {
    id: "sara-lucia-diaz-puerta",
    name: "Sara Lucía Díaz Puerta",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/saraluciadiazpuerta/",
    role: "Miembro",
    chapters: ["comsoc"],
    ieeeMember: true,
  },
  {
    id: "oscar-stiven-munoz-ramirez",
    name: "Oscar Stiven Muñoz Ramírez",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/stivenmunoz/",
    github: "https://github.com/OscarMURA",
    role: "Miembro",
    chapters: ["wie"],
    ieeeMember: true,
  },
  {
    id: "manuela-marin-millan",
    name: "Manuela Marín Millán",
    linkedin: "https://www.linkedin.com/in/manuela-marin-millan-174a36390/",
    career: "Ingeniería de Sistemas",
    role: "Miembro",
    chapters: [{ slug: "cis", role: "Presidenta" }],
    ieeeMember: true,
  },
  {
    id: "jose-david-rodriguez-pinilla",
    name: "José David Rodríguez Pinilla",
    career: "Ingeniería de Sistemas e Ingeniería Telemática",
    linkedin: "https://www.linkedin.com/in/jose-david-rodriguez-pinilla-b0752526b/",
    website: "https://josed235.github.io/",
    role: "Miembro",
    chapters: ["aes", "cs", "comsoc", "wie"],
    committees: ["innovacion-desarrollo"],
    ieeeMember: true,
  },
  {
    id: "samuel-barona",
    name: "Samuel Barona",
    linkedin: "https://www.linkedin.com/in/samuel-barona-network-cloud/",
    career: "Ingeniería Telemática",
    role: "Miembro",
    chapters: ["cs", { slug: "comsoc", role: "Presidente" }, "wie", "cis", "pes"],
    ieeeMember: true,
  },
  {
    id: "isabella-londono",
    name: "Isabella Londoño",
    career: "Ingeniería de Sistemas e Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/isabella-londo%C3%B1o-lerma-b8b099393/",
    role: "Miembro",
    chapters: ["pes"],
    ieeeMember: true,
  },
  {
    id: "sara-sofia-bedoya",
    name: "Sara Sofía Bedoya",
    career: "Ingeniería en Energía Inteligente",
    role: "Miembro",
    chapters: [{ slug: "pes", role: "Presidenta" }],
    ieeeMember: true,
  },
  {
    id: "maria-camila-munoz",
    name: "María Camila Muñoz",
    career: "Ingeniería en Energía Inteligente",
    role: "Miembro",
    chapters: ["pes"],
    ieeeMember: true,
  },
  {
    id: "nicolas-diaz-higuera",
    name: "Nicolás Díaz Higuera",
    linkedin: "https://www.linkedin.com/in/nicolas-diaz-higuera-7248b3327/",
    role: "Miembro",
    chapters: ["pes"],
    ieeeMember: true,
  },
  {
    id: "juan-david-maldonado",
    name: "Juan David Maldonado",
    career: "Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/juan-david-maldonado-c%C3%B3rdoba-9b9289202/",
    role: "Miembro",
    chapters: ["pes"],
    ieeeMember: true,
  },
  {
    id: "luis-zambrano",
    name: "Luis Zambrano",
    career: "Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/luis-miguel-zambrano-22910927b/",
    role: "Miembro",
    chapters: ["pes"],
    ieeeMember: true,
  },
  {
    id: "john-maurice-hortua",
    name: "John Maurice Hortúa",
    role: "Miembro",
    chapters: ["cs", "cis"],
    ieeeMember: true,
  },
  {
    id: "juan-correa",
    name: "Juan Correa",
    role: "Miembro",
    chapters: ["comsoc", "pes"],
    ieeeMember: true,
  },
  {
    id: "sara-castrillon-roldan",
    name: "Sara Castrillón Roldán",
    career: "Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/saracroldan/",
    role: "Miembro",
    chapters: ["pes", "wie"],
    ieeeMember: true,
  },
  {
    id: "gabriela-mosquera-morales",
    name: "Gabriela Mosquera Morales",
    career: "Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/gabriela-mosquera-3870443b9/",
    role: "Miembro",
    chapters: ["pes", "wie"],
    committees: ["innovacion-desarrollo"],
    ieeeMember: true,
  },
  {
    id: "faiber-stiven-piedrahita",
    name: "Faiber Stiven Piedrahíta",
    linkedin: "https://www.linkedin.com/in/faiber-piedrahita-113911231/",
    career: "Ingeniería de Sistemas",
    role: "Miembro",
    committees: [{ slug: "comunidad-alianzas", role: "Event Owner" }],
    chapters: ["cs", "cis"],
    ieeeMember: true,
  },
  {
    id: "maria-del-mar-villada",
    name: "María del Mar Villada",
    career: "Ingeniería en Energía Inteligente",
    role: "Miembro",
    committees: ["innovacion-desarrollo"],
  },
  {
    id: "alejandro-rendon-garzon",
    name: "Alejandro Rendón Garzón",
    role: "Miembro",
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "esteban-gaviria-zambrano",
    name: "Esteban Gaviria Zambrano",
    career: "Ingeniería de Sistemas e Ingeniería Telemática",
    linkedin: "https://www.linkedin.com/in/esteban-gaviria-zambrano/",
    website: "https://estebangzam.github.io/ai",
    role: "Miembro",
    chapters: ["cs"],
    ieeeMember: true,
  },
  {
    id: "alejandro-perez-garcia",
    name: "Alejandro Pérez García",
    role: "Miembro",
    chapters: ["cs"],
    ieeeMember: true,
  },
  {
    id: "ana-sofia-henao",
    name: "Ana Sofía Henao",
    role: "Miembro",
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "juan-manuel-casanova",
    name: "Juan Manuel Casanova",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/juan-manuel-casanova/",
    role: "Miembro",
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "fredy-alejandro-cifuentes-perez",
    name: "Fredy Alejandro Cifuentes Pérez",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/fredy-alejandro-cifuentes-/",
    role: "Miembro",
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "andres-felipe-rivas-ospina",
    name: "Andrés Felipe Rivas Ospina",
    career: "Ingeniería de Sistemas e Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/andr%C3%A9s-felipe-rivas-ospina-104728380/",
    github: "https://github.com/MekiahxAndres",
    role: "Miembro",
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "miguel-perez",
    name: "Miguel Pérez",
    role: "Miembro",
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "catalina-aguirre-arroyo",
    name: "Catalina Aguirre Arroyo",
    linkedin: "https://www.linkedin.com/in/catalinaaguirrearroyo/",
    career: "Biología",
    role: "Miembro",
    chapters: [{ slug: "wie", role: "Presidenta" }],
    ieeeMember: true,
  },
  {
    id: "carol-andrea-mosquera",
    name: "Carol Andrea Mosquera",
    role: "Miembro",
    chapters: ["comsoc"],
    ieeeMember: true,
  },
  {
    id: "isabella-cuervo-vargas",
    name: "Isabella Cuervo Vargas",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/isabella-cuervo-vargas-software-engineer-ai/",
    website: "https://himalayas.app/@isabellacuervovargas",
    role: "Miembro",
    chapters: ["cs", "wie"],
    ieeeMember: true,
  },
  {
    id: "luis-felipe-cadena-cortes",
    name: "Luis Felipe Cadena Cortés",
    linkedin: "https://www.linkedin.com/in/luis-felipe-cadena-cortes/",
    career: "Ingeniería de Sistemas",
    role: "Miembro",
    chapters: ["cs", "wie"],
    committees: [{ slug: "marketing-identidad", role: "Líder" }],
    ieeeMember: true,
  },
  {
    id: "melissa-dayana-mora-ballesteros",
    name: "Melissa Dayana Mora Ballesteros",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/melissa-mora-ballesteros/",
    role: "Miembro",
    chapters: ["wie"],
    ieeeMember: true,
  },
  {
    id: "diana-isabella-ramirez-caracas",
    name: "Diana Isabella Ramírez Caracas",
    role: "Miembro",
    chapters: [{ slug: "wie", role: "Vicepresidenta" }],
    ieeeMember: true,
  },
  {
    id: "natalia-delgado",
    name: "Natalia Delgado",
    linkedin: "https://www.linkedin.com/in/nataliadelgadoarenas/",
    career: "Ingeniería de Sistemas",
    role: "Miembro",
    chapters: [{ slug: "wie", role: "Tesorera" }],
  },
  // ── Grupo General: sesión de fotos 2026 (Drive de la rama, por comité) ──
  {
    id: "valeria-valencia",
    name: "Valeria Valencia",
    role: "Miembro",
    committees: [{ slug: "comunidad-alianzas", role: "Líder" }],
  },
  {
    id: "ivan-quintero",
    name: "Iván Quintero",
    role: "Miembro",
    committees: ["comunidad-alianzas"],
  },
  {
    id: "juana-mercado",
    name: "Juana Mercado",
    role: "Miembro",
    committees: ["comunidad-alianzas"],
    chapters: ["cs", "comsoc", "cis", "wie"],
    ieeeMember: true,
  },
  {
    id: "miguel-pabon",
    name: "Miguel Pabón",
    role: "Miembro",
    committees: ["comunidad-alianzas"],
  },
  {
    id: "pablo-de-francisco",
    name: "Pablo De Francisco",
    role: "Miembro",
    committees: ["comunidad-alianzas"],
    chapters: ["cs", "comsoc"],
    ieeeMember: true,
  },
  {
    id: "valeria-piza",
    name: "Valeria Piza",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/valeria-piza-saavedra/",
    role: "Miembro",
    committees: ["comunidad-alianzas"],
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "andres-felipe-valencia",
    name: "Andrés Felipe Valencia",
    website: "https://twfoxcrack.com",
    role: "Miembro",
    committees: ["innovacion-desarrollo"],
  },
  {
    id: "edisson-david-ramirez-guevara",
    name: "Edisson David Ramírez Guevara",
    role: "Miembro",
    committees: ["innovacion-desarrollo"],
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "miguel-correa",
    name: "Miguel Correa",
    career: "Ingeniería en Energía Inteligente",
    linkedin: "https://www.linkedin.com/in/juan-miguel-correa-975a6a36a/",
    role: "Miembro",
    committees: [{ slug: "innovacion-desarrollo", role: "Líder" }],
  },
  {
    id: "jeronimo-millan",
    name: "Jerónimo Millán",
    role: "Miembro",
    committees: ["innovacion-desarrollo"],
    chapters: ["cis"],
    ieeeMember: true,
  },
  {
    id: "andres-felipe-diaz",
    name: "Andrés Felipe Díaz",
    role: "Miembro",
    committees: ["marketing-identidad"],
  },
  {
    id: "krystal-angely-giraldo",
    name: "Krystal Angely Giraldo",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/krystal-angely-giraldo-ramirez-98a162208/",
    role: "Miembro",
    committees: ["marketing-identidad"],
  },
  {
    id: "maria-jose-gomez",
    name: "María José Gómez",
    career: "Ingeniería de Sistemas",
    linkedin: "https://www.linkedin.com/in/mar%C3%ADa-jose-g%C3%B3mez-vargas-a56b5033a/",
    role: "Miembro",
    committees: ["marketing-identidad"],
  },
  {
    id: "sebastian-jimenez",
    name: "Sebastián Jiménez",
    role: "Miembro",
    ieeeMember: true,
    chapters: ["comsoc", "cis", "wie"],
  },
  {
    id: "maria-juliana-nino-galvis",
    name: "María Juliana Niño Galvis",
    role: "Miembro",
    ieeeMember: true,
    chapters: ["cis"],
  },
  {
    id: "maria-alejandra-galve",
    name: "María Alejandra Galve",
    role: "Miembro",
    ieeeMember: true,
    chapters: ["pes"],
  },
  {
    id: "valentina-quintero-morales",
    name: "Valentina Quintero Morales",
    career: "Diseño Industrial",
    role: "Miembro",
    linkedin: "https://www.linkedin.com/in/valentina-q-8806342b2/",
    website: "https://www.behance.net/valentiquinter53",
    committees: ["innovacion-desarrollo"],
  },
];
