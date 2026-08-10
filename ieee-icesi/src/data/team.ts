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
import presiPhoto from "../assets/images/members/presi.jpeg";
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

  // ── Pertenencias (una persona puede tener varias) ──
  board?: boolean; // ¿junta directiva?
  chapters?: Membership[]; // ["wie"] o [{ slug: "wie", role: "Coordinadora" }]
  committees?: Membership[]; // ["eventos"] o [{ slug: "eventos", role: "Líder" }]
}

// ── Utilidades para leer las pertenencias ──
// Las usa community.astro; se exportan aquí para que la forma del dato
// y la manera de leerlo vivan en el mismo archivo.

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
  { slug: "eventos", name: "Comité de Eventos" },
  { slug: "comunicaciones", name: "Comité de Comunicaciones" },
  { slug: "logistica", name: "Comité de Logística" },
  { slug: "proyectos", name: "Comité de Proyectos" },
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
    board: true,
    committees: ["proyectos"],
  },
  {
    id: "vicepresidente-2026",
    name: "Laura Fernández Arango",
    role: "Vicepresidenta",
    photo: vicePhoto,
    linkedin: "https://www.linkedin.com/in/laura-fernandez-2354823a7/",
    board: true,
    chapters: ["wie"],
  },
  {
    id: "secretario-2026",
    name: "Alejandro Osejo Ochoa",
    role: "Secretario",
    photo: secrePhoto,
    linkedin: "https://www.linkedin.com/in/aosejo/",
    board: true,
    chapters: ["cs"],
  },
  {
    id: "tesorero-2026",
    name: "Alejandro Londoño",
    role: "Tesorero",
    photo: treasPhoto,
    linkedin: "https://www.linkedin.com/in/alejandro-londo%C3%B1o-berm%C3%BAdez/",
    board: true,
    chapters: ["cs"],
  },
  {
    id: "webmaster-2026",
    name: "Maria Juliana Marin Shek",
    role: "WebMaster",
    photo: webPhoto,
    linkedin: "https://www.linkedin.com/in/maria-juliana-marin-shek/",
    board: true,
    chapters: [
      { slug: "comsoc", role: "Vicepresidenta" },
      { slug: "wie", role: "WebMaster" },
      { slug: "cs", role: "WebMaster" },
    ],
    committees: [{ slug: "comunicaciones", role: "WebMaster" }],
  },

  // ── Coordinadores de capítulos ──
  {
    id: "coord-pes-2026",
    name: "Nombre Apellido",
    role: "Coordinador PES",
    linkedin: "https://www.linkedin.com/in/usuario/",
    chapters: [{ slug: "pes", role: "Coordinador" }],
  },
  {
    id: "coord-wie-2026",
    name: "Nombre Apellido",
    role: "Coordinadora WIE",
    chapters: [{ slug: "wie", role: "Coordinadora" }],
    committees: ["comunicaciones"], // aquí es solo miembro
  },
  {
    id: "coord-cs-2026",
    name: "Nombre Apellido",
    role: "Coordinador CS",
    chapters: [{ slug: "cs", role: "Coordinador" }],
  },

  // ── Miembros de comités ──
  {
    id: "miembro-eventos-01",
    name: "Nombre Apellido",
    role: "Miembro",
    committees: ["eventos"],
  },
  {
    id: "miembro-comunicaciones-01",
    name: "Nombre Apellido",
    role: "Miembro",
    committees: ["comunicaciones"],
  },
  {
    id: "miembro-proyectos-01",
    name: "Nombre Apellido",
    role: "Miembro",
    committees: ["proyectos"],
    chapters: ["cs"],
  },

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
    role: "Miembro",
  },
  {
    id: "david-esteban-dulce",
    name: "David Esteban Dulce",
    role: "Miembro",
  },
  {
    id: "nicolas-javier-salazar-echeverry",
    name: "Nicolás Javier Salazar Echeverry",
    role: "Miembro",
  },
  {
    id: "isabella-hernandez",
    name: "Isabella Hernández",
    role: "Miembro",
  },
  {
    id: "felipe-rojas-prado",
    name: "Felipe Rojas Prado",
    role: "Miembro",
  },
  {
    id: "sara-lucia-diaz-puerta",
    name: "Sara Lucía Díaz Puerta",
    role: "Miembro",
  },
  {
    id: "oscar-stiven-munoz-ramirez",
    name: "Oscar Stiven Muñoz Ramírez",
    role: "Miembro",
  },
  {
    id: "manuela-marin-millan",
    name: "Manuela Marín Millán",
    role: "Miembro",
  },
  {
    id: "jose-david-rodriguez-pinilla",
    name: "José David Rodríguez Pinilla",
    role: "Miembro",
  },
  {
    id: "samuel-barona",
    name: "Samuel Barona",
    role: "Miembro",
  },
  {
    id: "isabella-londono",
    name: "Isabella Londoño",
    role: "Miembro",
  },
  {
    id: "sara-sofia-bedoya",
    name: "Sara Sofía Bedoya",
    role: "Miembro",
  },
  {
    id: "maria-camila-munoz",
    name: "María Camila Muñoz",
    role: "Miembro",
  },
  {
    id: "nicolas-diaz-higuera",
    name: "Nicolás Díaz Higuera",
    role: "Miembro",
  },
  {
    id: "juan-david-maldonado",
    name: "Juan David Maldonado",
    role: "Miembro",
  },
  {
    id: "luis-zambrano",
    name: "Luis Zambrano",
    role: "Miembro",
  },
  {
    id: "john-maurice-hortua",
    name: "John Maurice Hortúa",
    role: "Miembro",
  },
  {
    id: "juan-correa",
    name: "Juan Correa",
    role: "Miembro",
  },
  {
    id: "sara-castrillon-roldan",
    name: "Sara Castrillón Roldán",
    role: "Miembro",
  },
  {
    id: "gabriela-mosquera-morales",
    name: "Gabriela Mosquera Morales",
    role: "Miembro",
  },
  {
    id: "faiber-stiven-piedrahita",
    name: "Faiber Stiven Piedrahíta",
    role: "Miembro",
  },
  {
    id: "maria-del-mar-villada",
    name: "María del Mar Villada",
    role: "Miembro",
  },
  {
    id: "alejandro-rendon-garzon",
    name: "Alejandro Rendón Garzón",
    role: "Miembro",
  },
  {
    id: "esteban-gaviria-zambrano",
    name: "Esteban Gaviria Zambrano",
    role: "Miembro",
  },
  {
    id: "alejandro-perez-garcia",
    name: "Alejandro Pérez García",
    role: "Miembro",
  },
  {
    id: "ana-sofia-henao",
    name: "Ana Sofía Henao",
    role: "Miembro",
  },
  {
    id: "juan-manuel-casanova",
    name: "Juan Manuel Casanova",
    role: "Miembro",
  },
  {
    id: "fredy-alejandro-cifuentes-perez",
    name: "Fredy Alejandro Cifuentes Pérez",
    role: "Miembro",
  },
  {
    id: "andres-felipe-rivas-ospina",
    name: "Andrés Felipe Rivas Ospina",
    role: "Miembro",
  },
  {
    id: "miguel-perez",
    name: "Miguel Pérez",
    role: "Miembro",
  },
  {
    id: "catalina-aguirre-arroyo",
    name: "Catalina Aguirre Arroyo",
    role: "Miembro",
  },
  {
    id: "carol-andrea-mosquera",
    name: "Carol Andrea Mosquera",
    role: "Miembro",
  },
  {
    id: "isabella-cuervo-vargas",
    name: "Isabella Cuervo Vargas",
    role: "Miembro",
  },
  {
    id: "luis-felipe-cadena-cortes",
    name: "Luis Felipe Cadena Cortés",
    role: "Miembro",
  },
  {
    id: "melissa-dayana-mora-ballesteros",
    name: "Melissa Dayana Mora Ballesteros",
    role: "Miembro",
  },
  {
    id: "diana-isabella-ramirez-caracas",
    name: "Diana Isabella Ramírez Caracas",
    role: "Miembro",
  },
];
