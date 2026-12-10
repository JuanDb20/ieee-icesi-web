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
import { team, committees, roleIn, belongsTo, personSlug, type TeamMember } from "./team";
import { chapters } from "./chapters";
import { photoFor } from "./photos";
import type { CV } from "./cv";
import juradoPhoto from "../assets/images/advisors/jose-luis-jurado-munoz.jpg";
import navarroPhoto from "../assets/images/advisors/andres-navarro-cadavid.jpg";
import villegasPhoto from "../assets/images/advisors/norha-m-villegas.jpg";
import arangurenPhoto from "../assets/images/advisors/juan-felipe-aranguren.jpg";
import sarriaPhoto from "../assets/images/advisors/milton-orlando-sarria-paja.jpg";
import villotaPhoto from "../assets/images/advisors/angela-villota.jpg";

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
  /** true = ya no acompaña a la unidad (conserva su página en /consejeros) */
  former?: boolean;
  name: string;
  role: string;
  photo?: ImageMetadata;
  /** Descripción breve, tomada de perfiles públicos y oficiales. */
  bio?: string;
  /** Perfil profesional público (fuente de la descripción). */
  url?: string;
  /** Si tiene página propia en /consejeros/<slug> */
  slug?: string;
  /** Cargo actual fuera de la rama (aparece bajo el nombre en su página) */
  headline?: string;
  /** Hoja de vida (mismo formato que src/data/cv.ts). Sin correos ni teléfonos. */
  cv?: CV;
}

// Tomados de los cargos registrados en IEEE (OU Analytics, dic 2026).
export const advisors: Advisor[] = [
  {
    unit: "rama",
    name: "José Luis Jurado Muñoz",
    role: "Consejero de la rama",
    slug: "jose-luis-jurado-munoz",
    photo: juradoPhoto,
    headline: "Director del programa de Ingeniería de Sistemas · Universidad Icesi",
    bio: "Doctor en Ingeniería de Software y director del programa de Ingeniería de Sistemas de la Universidad Icesi. Arquitecto empresarial certificado en TOGAF, con más de 15 años como profesor universitario y experiencia en transformación digital y mejora de procesos de software. Acompaña a la rama como consejero desde noviembre de 2025.",
    url: "https://www.linkedin.com/in/jose-luis-jurado-mu%C3%B1oz",
    cv: {
      experiencia: [
        { cargo: "Director del programa de Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2021 – hoy" },
        {
          cargo: "Arquitecto de soluciones y de sistemas de información",
          lugar: "GrowData S.A.S.",
          periodo: "2020 – 2022",
          detalle:
            "Arquitectura empresarial del Consejo Nacional Electoral, proyecto Ciudadano Digital del SENA y Sistema de Subsidio Familiar de Vivienda del Ministerio de Vivienda.",
        },
        {
          cargo: "Profesor titular de la Facultad de Ingeniería",
          lugar: "Universidad de San Buenaventura Cali",
          periodo: "2013 – 2021",
          detalle: "Director del grupo de investigación LIDIS y coordinador de la Especialización en Procesos de Desarrollo de Software.",
        },
        {
          cargo: "Consultor y arquitecto de soluciones",
          lugar: "Kelsis, ADA, Comfenalco Valle, GreenSQA, Open Systems y Fortox",
          periodo: "2017 – 2019",
          detalle: "Transformación digital, arquitectura de procesos, gestión de conocimiento y calidad del diseño de software.",
        },
        {
          cargo: "Docente e investigador",
          lugar: "Universidad del Cauca y Corporación Universitaria Autónoma del Cauca",
          periodo: "2007 – 2013",
        },
        { cargo: "Secretario académico", lugar: "Institución Universitaria Colegio Mayor del Cauca", periodo: "2011 – 2013" },
        { cargo: "Consultor en procesos de negocio y de software", lugar: "TOTEMS Ltda. y SACES", periodo: "2008 – 2014" },
      ],
      formacion: [
        { titulo: "Doctorado en Ingeniería de Software", lugar: "Universidad del Cauca", periodo: "2014 – 2017" },
        { titulo: "Maestría en Computación", lugar: "Universidad del Cauca", periodo: "2010 – 2013" },
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad del Cauca", periodo: "2000 – 2007" },
      ],
      certificaciones: [{ nombre: "TOGAF 9 Certified", emisor: "The Open Group" }],
      habilidades: [
        "Investigación en ingeniería de software",
        "Mejora de procesos de software",
        "Arquitectura empresarial",
        "Sistemas de gestión de calidad",
        "Transformación digital",
      ],
    },
  },
  {
    unit: "comsoc",
    name: "Andrés Navarro Cadavid",
    role: "Asesor",
    slug: "andres-navarro-cadavid",
    photo: navarroPhoto,
    headline: "Coordinador del centro de investigación CENIT · Universidad Icesi",
    bio: "Ingeniero electrónico y magíster en Gestión Tecnológica de la Universidad Pontificia Bolivariana, y doctor en Telecomunicaciones de la Universitat Politècnica de València. IEEE Senior Member, experto de la UIT en gestión del espectro y televisión digital, y director regional de IEEE ComSoc para Latinoamérica (2022-2023). Coordina el centro CENIT de tecnología en salud de Icesi y la Fundación Valle del Lili.",
    url: "https://vtsociety.org/contact/andres-navarro-cadavid",
    cv: {
      experiencia: [
        {
          cargo: "Coordinador del centro de investigación CENIT",
          lugar: "Universidad Icesi",
          detalle: "Centro de tecnología en salud, conjunto entre el grupo de investigación Biomédica y la Fundación Valle del Lili.",
        },
        { cargo: "Chair del capítulo Colombia", lugar: "IEEE Vehicular Technology Society", periodo: "Actual" },
        { cargo: "Chair del Andean Council", lugar: "IEEE" },
        { cargo: "Director regional para Latinoamérica", lugar: "IEEE Communications Society", periodo: "2022 – 2023" },
        { cargo: "Miembro correspondiente del Humanitarian Technologies Board", lugar: "IEEE", periodo: "2024" },
        {
          cargo: "Asesor del Comité de Gestión del Espectro",
          lugar: "Agencia Nacional del Espectro (Colombia)",
          detalle: "Como experto de la UIT ha asesorado a distintos gobiernos en televisión digital y gestión del espectro.",
        },
      ],
      formacion: [
        { titulo: "Doctorado en Telecomunicaciones", lugar: "Universitat Politècnica de València", periodo: "2003" },
        { titulo: "Maestría en Gestión Tecnológica", lugar: "Universidad Pontificia Bolivariana", periodo: "1999" },
        { titulo: "Ingeniería Electrónica", lugar: "Universidad Pontificia Bolivariana", periodo: "1993" },
      ],
      proyectos: [
        { nombre: "COST CA20120 INTERACT", detalle: "y las acciones anteriores COST CA15104 IRACON, COST IC1004 y COST 2100" },
      ],
      reconocimientos: ["IEEE Senior Member desde 2014 (miembro desde 1995)", "Miembro de IEICE y EurAAP"],
      habilidades: ["Gestión del espectro", "Planificación de radio móvil (5G y 6G)", "Propagación de radio", "m-Health"],
    },
  },
  {
    unit: "cs",
    name: "Juan Felipe Aranguren",
    role: "Asesor",
    slug: "juan-felipe-aranguren",
    photo: arangurenPhoto,
    headline: "Profesor de tiempo completo, Departamento de Computación y Sistemas Inteligentes · Universidad Icesi",
    bio: "Ingeniero de sistemas y administrador de empresas de la Universidad Icesi, con un Global MBA de Icesi y Tulane University. Profesor de Algoritmos y Programación e Ingeniería de Software, se interesa en el uso de la inteligencia artificial para mejorar la enseñanza en programas STEAM. Antes coordinó durante cinco años el mejoramiento continuo, la calidad y la acreditación de la Facultad Barberi.",
    url: "https://www.linkedin.com/in/juanfaranguren/",
    cv: {
      experiencia: [
        {
          cargo: "Profesor de tiempo completo",
          lugar: "Universidad Icesi",
          periodo: "2025 – hoy",
          detalle: "Algoritmos y Programación e Ingeniería de Software para los programas de la Facultad Barberi.",
        },
        {
          cargo: "Coordinador de Mejoramiento Continuo, Calidad y Acreditación",
          lugar: "Facultad Barberi de Ingeniería, Diseño y Ciencias Aplicadas · Universidad Icesi",
          periodo: "2020 – 2025",
        },
        { cargo: "Profesor hora cátedra", lugar: "Universidad Icesi", periodo: "2021 – 2024" },
        {
          cargo: "Asistente de Mejoramiento Continuo, Calidad y Acreditación",
          lugar: "Facultad de Ciencias Naturales · Universidad Icesi",
          periodo: "2017 – 2019",
        },
        { cargo: "Analista de Acreditación", lugar: "Universidad Icesi", periodo: "2016 – 2017" },
        { cargo: "Financial Planning Trainee", lugar: "RB", periodo: "2014 – 2015" },
      ],
      formacion: [
        { titulo: "Master of Business Administration (MBA)", lugar: "Tulane University – A.B. Freeman School of Business", periodo: "2018 – 2020" },
        { titulo: "Global MBA", lugar: "Universidad Icesi", periodo: "2018 – 2020" },
        { titulo: "Ingeniería de Sistemas", lugar: "Universidad Icesi", periodo: "2009 – 2015" },
        { titulo: "Administración de Empresas", lugar: "Universidad Icesi", periodo: "2008 – 2015" },
      ],
      certificaciones: [{ nombre: "Diplomado en Docencia Universitaria" }, { nombre: "Duolingo English Fluency: Expert" }],
      habilidades: ["IA en educación", "E-learning", "Investigación educativa", "Aseguramiento de la calidad", "Acreditación nacional e internacional"],
      idiomas: [
        { idioma: "Español", nivel: "Nativo" },
        { idioma: "Inglés", nivel: "Profesional" },
        { idioma: "Portugués", nivel: "Básico" },
      ],
    },
  },
  {
    unit: "cs",
    former: true,
    slug: "norha-m-villegas",
    name: "Norha M. Villegas",
    role: "Primera asesora de Computer Society",
    bio: "Ingeniera de software de Icesi y doctora en Ciencias de la Computación (University of Victoria, Canadá). Fue decana de la Facultad Barberi de Ingeniería de Icesi y la primera mujer en Colombia en ser IEEE Senior Member. Hoy dirige el programa de Ingeniería de Software de la University of Victoria.",
    url: "https://www.uvic.ca/ecs/software/research/our-researchers/villegas-norha-m.php",
    photo: villegasPhoto,
    headline: "Directora del programa de Ingeniería de Software · University of Victoria (Canadá)",
    cv: {
      experiencia: [
        { cargo: "Directora del programa de Ingeniería de Software", lugar: "University of Victoria, Canadá", periodo: "Actual" },
        { cargo: "Decana de la Facultad Barberi de Ingeniería, Diseño y Ciencias Aplicadas", lugar: "Universidad Icesi" },
        {
          cargo: "Directora del programa de Ingeniería de Sistemas",
          lugar: "Universidad Icesi",
          detalle: "Durante 9 años, en los que lo posicionó entre los mejores del país.",
        },
        { cargo: "Profesora asociada, Departamento de Computación y Sistemas Inteligentes", lugar: "Universidad Icesi" },
      ],
      formacion: [
        { titulo: "Doctorado en Ciencias de la Computación", lugar: "University of Victoria, Canadá" },
        { titulo: "Ingeniería de Software", lugar: "Universidad Icesi" },
      ],
      proyectos: [
        {
          nombre: "Mitigating Uncertainty Interactions in GenAI-based Adaptive Systems",
          detalle: "Artículo en ACSOS 2026",
          url: "https://conf.researchr.org/profile/conf/norhamvillegas",
        },
      ],
      reconocimientos: [
        "Primera mujer en Colombia en ser IEEE Senior Member",
        "Women that Build – Global Digital Leader 2022, Globant",
      ],
      habilidades: ["Ingeniería de software", "Gemelos digitales", "Sistemas autoadaptativos", "Educación STEM"],
    },
  },
  {
    unit: "cis",
    name: "Milton Orlando Sarria-Paja",
    role: "Asesor",
    slug: "milton-orlando-sarria-paja",
    photo: sarriaPhoto,
    headline: "Profesor · Universidad Icesi",
    bio: "Ingeniero electrónico y magíster en Automatización Industrial de la Universidad Nacional de Colombia, y doctor en Telecomunicaciones del INRS (Montreal, Canadá). Se especializa en procesamiento de señales, reconocimiento de patrones y aprendizaje automático aplicados a la salud, la rehabilitación, el procesamiento de voz y la bioacústica. Su producción científica suma más de 560 citas en Google Scholar.",
    url: "https://www.linkedin.com/in/miltonsarriapaja/",
    cv: {
      experiencia: [
        { cargo: "Profesor", lugar: "Universidad Icesi", periodo: "2024 – hoy" },
        { cargo: "Profesor", lugar: "Universidad Santiago de Cali", periodo: "2017 – 2023" },
        {
          cargo: "Investigador doctoral",
          lugar: "INRS – Institut national de la recherche scientifique (Montreal)",
          periodo: "2012 – 2017",
          detalle: "Investigación sobre el análisis y las aplicaciones de la voz susurrada.",
        },
        { cargo: "Pasantía de investigación", lugar: "Honda Research Institute Europe (Alemania)", periodo: "2015 – 2016" },
        { cargo: "Investigador y docente", lugar: "Instituto Tecnológico Metropolitano (Medellín)", periodo: "2009 – 2011" },
        { cargo: "Docente", lugar: "Universidad Autónoma de Manizales", periodo: "2007 – 2009" },
        { cargo: "Joven investigador y docente", lugar: "Universidad Nacional de Colombia (Manizales)", periodo: "2007 – 2009" },
      ],
      formacion: [
        { titulo: "Doctorado en Telecomunicaciones", lugar: "INRS, Canadá", periodo: "2012 – 2017" },
        { titulo: "Maestría en Ingeniería – Automatización Industrial", lugar: "Universidad Nacional de Colombia", periodo: "2006 – 2009" },
        { titulo: "Ingeniería Electrónica", lugar: "Universidad Nacional de Colombia", periodo: "2001 – 2006" },
      ],
      proyectos: [{ nombre: "Sitio personal", url: "https://miltonsp.com/" }],
      habilidades: ["Ciencia de datos", "IA aplicada", "Machine learning", "Deep learning", "Procesamiento de señales", "Aplicaciones biomédicas"],
      idiomas: [
        { idioma: "Español", nivel: "Nativo" },
        { idioma: "Inglés", nivel: "Profesional" },
        { idioma: "Francés", nivel: "Básico" },
      ],
    },
  },
  {
    unit: "wie",
    name: "Ángela Villota Gómez",
    role: "Asesora",
    slug: "angela-villota",
    photo: villotaPhoto,
    headline: "Profesora asistente · Universidad Icesi",
    bio: "Doctora en Ciencias de la Computación de la Universidad de París I Panthéon-Sorbonne, e ingeniera y magíster en Ingeniería y Ciencias de la Computación de la Universidad del Valle. Es profesora de la Universidad Icesi desde 2011.",
    url: "https://www.linkedin.com/in/%C3%A1ngela-villota-g%C3%B3mez-b6a78730/",
    cv: {
      experiencia: [
        { cargo: "Profesora asistente", lugar: "Universidad Icesi", periodo: "2021 – hoy" },
        { cargo: "Profesora auxiliar", lugar: "Universidad Icesi", periodo: "2011 – 2021" },
      ],
      formacion: [
        { titulo: "Doctorado en Ciencias de la Computación", lugar: "Université Paris I Panthéon-Sorbonne", periodo: "2015 – 2018" },
        { titulo: "Maestría en Ingeniería y Ciencias de la Computación", lugar: "Universidad del Valle", periodo: "2010" },
        {
          titulo: "Ingeniería de Sistemas y Computación (lenguajes de programación y programación por restricciones)",
          lugar: "Universidad del Valle",
          periodo: "2006",
        },
      ],
      proyectos: [{ nombre: "A Framework for Automated and Composable Testing of Component-based Services", detalle: "Publicación" }],
      reconocimientos: ["Beca Colfuturo"],
      certificaciones: [
        { nombre: "SQL sobre Databricks" },
        { nombre: "Snowflake for Beginners" },
        { nombre: "EF SET English Certificate (C2)", emisor: "EF" },
      ],
      habilidades: ["Resolución de problemas", "Diseño de cursos técnicos", "Pruebas de software"],
      idiomas: [
        { idioma: "Español", nivel: "Nativo" },
        { idioma: "Inglés", nivel: "C2" },
        { idioma: "Francés", nivel: "Profesional" },
      ],
    },
  },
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

/**
 * Junta Directiva del Grupo General: los cargos de la rama (presidente,
 * vicepresidente, secretario, tesorero y webmaster) más los líderes de comité
 * y el Event Owner.
 */
export function ggBoard(): BoardSeat[] {
  const officers = generalBoard();
  const inBoard = new Set(officers.map((s) => personSlug(s.person)));
  const leaders = committees.flatMap((c) =>
    team
      .filter((p) => !inBoard.has(personSlug(p)) && /^(líder|lider|event owner)/i.test(roleIn(p.committees, c.slug)))
      .map((p) => {
        const r = roleIn(p.committees, c.slug);
        return seat(p, /^l[ií]der/i.test(r) ? `Líder de ${c.name.replace(/^Comité de /, "")}` : r, "rama");
      }),
  ).sort((x, y) => Number(/^event/i.test(x.role)) - Number(/^event/i.test(y.role)));
  return [...officers, ...leaders];
}

/** Todo el Grupo General: su junta y quienes están en algún comité. */
export function ggMembers(): BoardSeat[] {
  const junta = ggBoard();
  const inJunta = new Set(junta.map((s) => personSlug(s.person)));
  const rest = team
    .filter((p) => !inJunta.has(personSlug(p)) && (p.committees?.length ?? 0) > 0)
    .map((p) => {
      const c = p.committees![0];
      const slug = typeof c === "string" ? c : c.slug;
      return seat(p, roleIn(p.committees, slug), slug);
    })
    .sort((a, b) => (a.role === "Miembro" ? 1 : 0) - (b.role === "Miembro" ? 1 : 0) || a.person.name.localeCompare(b.person.name, "es"));
  return [...junta, ...rest];
}

/** Cargos de la rama (board: true en team.ts): base de la junta de la rama. */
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
  // Todos los presidentes, también los de capítulos en apertura que ya lo tienen.
  const presidents = chapters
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
  return advisors.filter((a) => a.unit === unit && !a.former);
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
