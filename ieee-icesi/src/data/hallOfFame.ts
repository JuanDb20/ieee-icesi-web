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
import pachonPhoto from "../assets/history/alvaro-pachon.jpg";
import diegoPhoto from "../assets/history/diego-londono-delgado.jpg";
import cuellarPhoto from "../assets/history/juan-carlos-cuellar-quinonez.jpg";

export type HofCategory =
  | "primer-consejero"
  | "primer-presidente"
  | "fundacion"
  | "logros"
  | "trayectoria"
  | "referente"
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
  referente: {
    label: "Referente",
    description: "Una trayectoria que es referencia en IEEE, en la academia o en su campo, más allá de la rama.",
    icon: "🌎",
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
  year?: string;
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
  /** Semblanza: el legado de la persona en un párrafo o dos (la tarjeta se ensancha) */
  summary?: string;
  now?: string;
  url?: string;
}

export const hallOfFame: HallOfFamer[] = [
  {
    name: "Norha M. Villegas",
    summary:
      "Ingeniera de software de Icesi y doctora en Ciencias de la Computación de la University of Victoria, en Canadá. Abrió camino para las ingenieras del país al convertirse en la primera mujer en Colombia en recibir el grado de IEEE Senior Member.\n\nComo decana de la Facultad Barberi y directora durante nueve años del programa de Ingeniería de Sistemas, dejó una huella profunda en la formación de ingenieros en Icesi. Hoy dirige el programa de Ingeniería de Software de la University of Victoria. En la rama acompañó los primeros pasos de Women in Engineering y dio el sí para abrir Computer Society.",
    advisorSlug: "norha-m-villegas",
    reasons: [
      {
        category: "referente",
        title: "Primera mujer en Colombia en ser IEEE Senior Member",
        year: "2013",
        detail:
          "Abrió el camino para las ingenieras del país en IEEE. Fue miembro ejecutiva del IEEE Technical Council on Software Engineering (TCSE) y es reconocida internacionalmente por su investigación en ingeniería de software.",
      },
      {
        category: "primer-consejero",
        title: "Primera asesora de IEEE Computer Society Icesi",
        unit: "cs",
        year: "2026",
        detail: "Dio el sí para abrir el capítulo de Computer Society en la Universidad Icesi.",
      },
      {
        category: "primer-consejero",
        title: "Primera asesora registrada de IEEE WIE Icesi",
        unit: "wie",
        year: "2015–2017",
        detail: "Acompañó al grupo de afinidad Women in Engineering de 2015 a 2017, según el historial de IEEE vTools.",
      },
      {
        category: "logros",
        title: "Women that Build Awards – Digital Leader",
        year: "2022",
        detail: "Reconocida por Globant entre las mujeres líderes en tecnología de Latinoamérica.",
      },
      {
        category: "referente",
        title: "Decana de la Facultad Barberi de Ingeniería, Diseño y Ciencias Aplicadas",
        detail:
          "Antes dirigió durante nueve años el programa de Ingeniería de Sistemas de Icesi. Hoy dirige el programa de Ingeniería de Software de la University of Victoria (Canadá).",
      },
    ],
  },
  {
    name: "Andrés Navarro Cadavid",
    summary:
      "Ingeniero electrónico, magíster en Gestión Tecnológica y doctor en Telecomunicaciones de la Universitat Politècnica de València. Es una de las voces de referencia de IEEE en la región: dirigió IEEE Communications Society para Latinoamérica y lidera la Vehicular Technology Society en Colombia.\n\nFue el primer consejero registrado de la rama y, años después, volvió para reactivar el capítulo de Communications Society, que volvió a tener junta en 2025.",
    advisorSlug: "andres-navarro-cadavid",
    reasons: [
      {
        category: "referente",
        title: "Director regional para Latinoamérica de IEEE Communications Society",
        year: "2022–2023",
        detail:
          "IEEE Senior Member desde 2014 y miembro desde 1995. Chair del capítulo Colombia de IEEE Vehicular Technology Society y del IEEE Andean Council, y miembro del Humanitarian Technologies Board (2024). Experto de la UIT en gestión del espectro.",
      },
      {
        category: "trayectoria",
        title: "Primer consejero registrado de la rama",
        year: "2009–2012",
        detail: "Consejero de la rama de 2009 a 2012, según el historial de IEEE vTools.",
      },
      {
        category: "servicio",
        title: "Reactivó IEEE ComSoc Icesi",
        unit: "comsoc",
        year: "2024",
        detail: "Volvió como asesor en octubre de 2024 y devolvió la vida al capítulo después de seis años sin actividad.",
      },
    ],
  },
  {
    name: "Juan Carlos Cuéllar Quiñónez",
    summary:
      "Profesor de la Universidad Icesi desde 1996, doctor en Ingeniería Telemática y director del programa de Ingeniería Telemática, al que llevó a la acreditación nacional e internacional.\n\nDurante una década fue el consejero de la rama: acompañó a diez juntas directivas y a generaciones enteras de voluntarios, y sostuvo a IEEE Icesi en sus años de construcción.",
    photo: cuellarPhoto,
    now: "Profesor de tiempo completo · Universidad Icesi",
    url: "https://www.linkedin.com/in/juan-carloscuellar-qui%C3%B1onez-2551911a6/",
    reasons: [
      {
        category: "trayectoria",
        title: "Consejero de la rama durante diez años",
        year: "2012–2022",
        detail: "Acompañó a diez juntas directivas, de mayo de 2012 a agosto de 2022. Es el consejero que más tiempo ha estado con la rama.",
      },
      {
        category: "referente",
        title: "Director del programa de Ingeniería Telemática",
        detail:
          "Lideró la acreditación nacional del programa ante el CNA (2017) y su acreditación y reacreditación internacional ante ABET (2016 y 2022). Profesor de Icesi desde 1996.",
      },
    ],
  },
  {
    name: "Ángela Villota Gómez",
    summary:
      "Doctora en Ciencias de la Computación de la Université Paris 1 Panthéon-Sorbonne y profesora de Icesi desde 2011, con investigación en pruebas de software.\n\nFue consejera de la rama durante tres años, en los que acompañó a tres juntas directivas, y luego asumió la asesoría de Women in Engineering para reabrir el grupo y darle una nueva etapa.",
    advisorSlug: "angela-villota",
    reasons: [
      {
        category: "primer-consejero",
        title: "Asesora de la reapertura de IEEE WIE Icesi",
        unit: "wie",
        year: "2025",
        detail: "Dio el sí para reabrir el grupo de afinidad Women in Engineering y lo acompaña desde febrero de 2025.",
      },
      {
        category: "trayectoria",
        title: "Consejera de la rama",
        year: "2022–2025",
        detail: "Acompañó a las juntas de Alexander Sánchez, Mariana Agudelo y Juan Sebastián Díaz, de agosto de 2022 a septiembre de 2025.",
      },
      {
        category: "referente",
        title: "Doctora en Ciencias de la Computación por la Université Paris 1 Panthéon-Sorbonne",
        detail: "Becaria Colfuturo, investigadora en pruebas de software y profesora de Icesi desde 2011.",
      },
    ],
  },
  {
    name: "Milton Orlando Sarria-Paja",
    summary:
      "Ingeniero electrónico y magíster de la Universidad Nacional, doctor en Telecomunicaciones del INRS de Montreal e investigador visitante en el Honda Research Institute Europe. Su trabajo en aprendizaje automático aplicado a la salud y la voz suma más de 560 citas.\n\nDio el sí para abrir Computational Intelligence Society, el capítulo de inteligencia artificial de la rama, y acompaña a su primera junta.",
    advisorSlug: "milton-orlando-sarria-paja",
    reasons: [
      {
        category: "primer-consejero",
        title: "Primer asesor de IEEE Computational Intelligence Society Icesi",
        unit: "cis",
        year: "2026",
        detail: "Dio el sí para abrir el capítulo de CIS en la Universidad Icesi.",
      },
      {
        category: "referente",
        title: "Investigador en inteligencia artificial y procesamiento de señales",
        detail:
          "Doctor en Telecomunicaciones del INRS (Montreal) e investigador visitante en el Honda Research Institute Europe. Su trabajo en aprendizaje automático aplicado a la salud y la voz suma más de 560 citas.",
      },
    ],
  },
  {
    name: "Álvaro Pachón",
    summary:
      "Jefe del Departamento de TIC de la Universidad Icesi, donde trabaja desde 1992.\n\nFue el primer asesor de Communications Society: acompañó la apertura del capítulo en diciembre de 2014 y sus primeros años, hasta 2018.",
    photo: pachonPhoto,
    now: "Jefe del Departamento de TIC · Universidad Icesi",
    url: "https://www.linkedin.com/in/%C3%A1lvaropach%C3%B3n-9a14b248/",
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
    name: "Juan Diego Balanta Molina",
    memberSlug: "juan-diego-balanta-molina",
    summary:
      "Presidente de IEEE Icesi en 2026 y primer presidente de IEEE Computer Society Icesi. Durante su gestión lideró una etapa de crecimiento, consolidación y proyección institucional para la rama, con una visión multidisciplinaria orientada a la investigación, la innovación, el desarrollo tecnológico y la formación de nuevos líderes.\n\nSu legado es una comunidad más activa, interdisciplinaria y ambiciosa, y las bases y oportunidades que deja para las generaciones que continúan. Los resultados de su periodo son reflejo del trabajo colectivo y del compromiso de los voluntarios de la rama.",
    reasons: [
      {
        category: "logros",
        title: "Mejor Voluntario Estudiantil de IEEE Colombia",
        year: "2026",
        detail:
          "Primer lugar del Premio Voluntario Estudiantil Ejemplar de IEEE Sección Colombia, entre los voluntarios estudiantiles de todo el país, por su liderazgo y compromiso con las iniciativas estudiantiles de la sección. Lo recibió el 4 de diciembre de 2026 en Bogotá.",
      },
      {
        category: "logros",
        title: "Presidente de IEEE Icesi en uno de sus periodos más exitosos",
        year: "2026",
        detail:
          "En un solo año la rama sumó nueve reconocimientos: primer lugar como Mejor Evento del Año por TestLab 2026, segundo lugar como Rama Ejemplar del Año, segundo lugar en Mejor Sitio Web de Rama Estudiantil, primera rama del Suroccidente y segunda de Colombia en la Reunión Nacional de Ramas, y primer puesto en los Premios Lidera de Icesi. Sus capítulos y equipos también fueron premiados en Women in Engineering, en colaboración entre ramas por LegalHack y en fotografía no técnica.",
      },
      {
        category: "primer-presidente",
        title: "Primer presidente de IEEE Computer Society Icesi",
        unit: "cs",
        year: "2026",
      },
      {
        category: "fundacion",
        title: "Reestructuró la rama en capítulos y grupos de afinidad",
        year: "2026",
        detail:
          "Organizó la rama en un Grupo General con comités, capítulos técnicos y grupos de afinidad, e impulsó la apertura de Computer Society, Computational Intelligence Society, Power & Energy Society y Aerospace and Electronic Systems Society.",
      },
      {
        category: "referente",
        title: "Ganador de la Hackathon de Innovación Legal LINXCO",
        year: "2026",
        detail: "Primer lugar en la hackathon de la Asociación Cavelier del Derecho y Legal Hackers Bogotá.",
      },
      {
        category: "referente",
        title: "Segundo lugar en el Concurso Nacional de Legal Tech \"Germán Cavelier\"",
        year: "2026",
        detail: "Reconocimiento nacional a su trabajo como desarrollador de soluciones de tecnología legal.",
      },
    ],
  },
  {
    name: "Mariana Agudelo Salazar",
    summary:
      "Estudiante de Ingeniería de Sistemas y Diseño de Medios Interactivos de Icesi.\n\nPresidió la rama entre 2023 y 2024 y luego reabrió Women in Engineering como su primera presidenta en esta nueva etapa, con una junta propia y una agenda dedicada a las mujeres en la ingeniería.",
    photo: marianaPhoto,
    now: "Ingeniería de Sistemas y Diseño de Medios Interactivos · Universidad Icesi",
    url: "https://www.linkedin.com/in/marianaagudelos/",
    reasons: [
      { category: "primer-presidente", title: "Primera presidenta de IEEE Women in Engineering Icesi", unit: "wie", year: "2025" },
      {
        category: "trayectoria",
        title: "Presidenta de la rama",
        year: "2023–2024",
        detail: "Lideró IEEE Icesi de julio de 2023 a diciembre de 2024, junto a Vanessa Sánchez Morales como vicepresidenta.",
      },
    ],
  },
  {
    name: "Diego Londoño Delgado",
    summary:
      "Ingeniero telemático de Icesi y magíster en Ingeniería Eléctrica de la Universidad de Chile. Hoy es Lead Architect en NTT DATA, en Madrid, especializado en comunicaciones móviles y virtualización de redes.\n\nFue el primer presidente de Communications Society Icesi y ganó la competencia de ética de IEEE para estudiantes.",
    photo: diegoPhoto,
    now: "Lead Architect en NTT DATA · Madrid",
    url: "https://www.linkedin.com/in/diegolondel/",
    reasons: [
      {
        category: "primer-presidente",
        title: "Primer presidente de IEEE Communications Society Icesi",
        unit: "comsoc",
        year: "2014",
        detail: "Presidió el capítulo de ComSoc de diciembre de 2014 a mayo de 2016.",
      },
      {
        category: "logros",
        title: "Primer lugar en la IEEE Students Ethics Competition",
        detail: "Ganó la competencia de ética de IEEE para estudiantes.",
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
