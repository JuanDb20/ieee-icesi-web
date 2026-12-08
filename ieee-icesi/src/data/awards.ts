// ============================================
// PREMIOS Y RECONOCIMIENTOS — IEEE ICESI
// ============================================
// Cada premio tiene su tarjeta en /awards y su página en /awards/[slug].
//
// ─────────────────────────────────────────────────────────────
// CÓMO AGREGAR UN PREMIO:
//   Añade un objeto al array `awards`.
//     - slug:        id para la URL (/awards/mi-premio)
//     - title:       nombre del premio, tal como lo entregaron
//     - place:       puesto, si aplica ("1.er lugar", "2.º lugar")
//     - category:    "Rama" | "Evento" | "Voluntariado" | "Capítulo" | "Competencia"
//     - awardedBy:   quién lo otorga ("IEEE Colombia · SAC Team")
//     - occasion:    dónde se entregó ("Reunión Nacional de Ramas 2026")
//     - date:        "AAAA-MM-DD" o, si no sabes el día, "AAAA-MM"
//     - recipients:  quién lo recibió (personas, la rama o un capítulo)
//     - summary:     una frase para la tarjeta
//     - description: párrafos para la página del premio (separados por \n\n)
//   Opcionales:
//     - chapter:     slug de chapters.ts si es de un capítulo (pinta su logo)
//     - event:       slug de events.ts del evento premiado (enlaza a él)
//
// CÓMO PONER LAS FOTOS:
//   Crea la carpeta src/assets/awards/[slug-del-premio]/ y suelta ahí
//   las fotos (.jpg .png .webp). La primera en orden alfabético es la
//   portada (llámala 00-portada.jpg para elegirla); todas salen en la
//   galería. Sin fotos, la tarjeta muestra un diseño de respaldo.
// ─────────────────────────────────────────────────────────────

export interface Award {
  slug: string;
  title: string;
  place?: string;
  category: "Rama" | "Evento" | "Voluntariado" | "Capítulo" | "Competencia";
  awardedBy: string;
  occasion?: string;
  date: string;
  recipients: string[];
  summary: string;
  description: string;
  chapter?: string;
  event?: string;
}

const RNR = "Reunión Nacional de Ramas (RNR) 2026";
const IEEE_CO = "IEEE Colombia · SAC Team Colombia";

export const awards: Award[] = [
  {
    slug: "rnr-2026-rama-suroccidente",
    title: "Mejor rama estudiantil del Suroccidente",
    place: "1.er lugar",
    category: "Rama",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "La rama quedó primera entre las ramas estudiantiles del suroccidente del país.",
    description:
      "En el ranking de ramas de la Reunión Nacional de Ramas 2026, que evalúan IEEE Colombia y el SAC Team, la Rama Estudiantil IEEE Icesi quedó en el primer lugar del Suroccidente.\n\nEl resultado recoge el trabajo de todo el año: eventos como TestLab y LegalHack, la reorganización de la rama en capítulos técnicos y grupos de afinidad, y el crecimiento de la comunidad.",
  },
  {
    slug: "rnr-2026-rama-colombia",
    title: "Rama Ejemplar de Colombia",
    place: "2.º lugar",
    category: "Rama",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "Segunda rama estudiantil del país en el ranking nacional de la RNR 2026.",
    description:
      "Entre todas las ramas estudiantiles IEEE de Colombia, la Rama Icesi obtuvo el segundo lugar como Rama Ejemplar en la Reunión Nacional de Ramas 2026.",
  },
  {
    slug: "testlab-2026-mejor-evento",
    title: "Mejor Evento del Año IEEE Colombia 2026",
    category: "Evento",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi", "Equipo organizador de TestLab 2026"],
    summary: "TestLab 2026 fue elegido el mejor evento del año de IEEE Colombia.",
    description:
      "TestLab 2026 reunió a cerca de 350 asistentes y a unas 18 empresas alrededor de la calidad de software: IA aplicada al testing, automatización de pruebas y uso de datos en procesos de calidad. Se hizo con GreenSQA y el Departamento de Ingeniería de Sistemas de la Universidad Icesi.\n\nEn la Reunión Nacional de Ramas 2026, IEEE Colombia lo reconoció como el mejor evento del año.",
    event: "testlab-2026",
  },
  {
    slug: "voluntario-del-ano-2026",
    title: "Mejor Voluntario del Año IEEE Colombia 2026",
    place: "1.er lugar",
    category: "Voluntariado",
    awardedBy: "IEEE Sección Colombia",
    occasion: "Premio Voluntario Estudiantil Ejemplar 2026 · Bogotá",
    date: "2026-12-04",
    recipients: ["Juan Diego Balanta Molina, presidente de la rama"],
    summary: "El presidente de la rama fue elegido el voluntario estudiantil ejemplar del país.",
    description:
      "IEEE Sección Colombia otorgó a Juan Diego Balanta Molina el primer lugar del Premio Voluntario Estudiantil Ejemplar 2026, entregado en Bogotá.\n\nEl premio reconoce su trabajo como presidente: la reestructuración de la rama en capítulos y grupos de afinidad, la apertura del capítulo Computer Society, y eventos como TestLab, LegalHack, Ellas Transforman y el Bootcamp de Directivos IEEE Colombia 2026, del que Icesi fue sede para el suroccidente.",
  },
  {
    slug: "rnr-2026-mejor-pagina-web",
    title: "Mejor Página Web de Rama",
    place: "2.º lugar",
    category: "Rama",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi", "María Juliana Marín Shek, WebMaster"],
    summary: "ieeeicesi.com quedó segunda entre las páginas web de las ramas del país.",
    description:
      "La página de la rama, ieeeicesi.com, obtuvo el segundo lugar como mejor página web de rama en la Reunión Nacional de Ramas 2026. Reúne los eventos, los capítulos y la comunidad para que cualquier estudiante sepa qué es IEEE y cómo hacer parte.",
  },
  {
    slug: "rnr-2026-wie",
    title: "Reconocimiento a Women in Engineering Icesi",
    category: "Capítulo",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["IEEE Women in Engineering Icesi"],
    summary: "El grupo de afinidad WIE fue reconocido en la RNR 2026.",
    description:
      "En la Reunión Nacional de Ramas 2026, el grupo de afinidad Women in Engineering de Icesi recibió un reconocimiento por su trabajo del año, que incluyó Ellas Transforman, el macroevento del Día de la Mujer con cerca de 10 grupos estudiantiles de la Facultad de Ingeniería.",
    chapter: "wie",
    event: "ellas-transforman",
  },
  {
    slug: "rnr-2026-legalhack",
    title: "Reconocimiento a LegalHack",
    category: "Evento",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "LegalHack, la hackathon entre ingeniería y derecho, fue reconocida en la RNR 2026.",
    description:
      "LegalHack reunió a cerca de 120 estudiantes de ingeniería y derecho, con el Semillero de Derecho y Transformación Digital TechJuris. Fue la primera actividad conjunta de las cuatro unidades de la rama, con un ponente por cada capítulo, y recibió un reconocimiento en la Reunión Nacional de Ramas 2026.",
    event: "legalhack",
  },
  {
    slug: "rnr-2026-fotografia",
    title: "Reconocimiento en fotografía",
    category: "Competencia",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "Reconocimiento en la categoría de fotografía de la RNR 2026.",
    description:
      "La rama recibió un reconocimiento en la categoría de fotografía de la Reunión Nacional de Ramas 2026.",
  },
  {
    slug: "rnr-2026-mejor-propuesta",
    title: "Premio a la mejor propuesta",
    category: "Voluntariado",
    awardedBy: IEEE_CO,
    occasion: RNR,
    date: "2026-09",
    recipients: ["Juan Diego Balanta Molina"],
    summary: "Premio de participación a la mejor propuesta en una de las charlas de la RNR 2026.",
    description:
      "Durante una de las charlas de la Reunión Nacional de Ramas 2026, la propuesta presentada por Juan Diego Balanta Molina fue elegida como la mejor y recibió un premio de participación.",
  },
  {
    slug: "linxco-2026",
    title: "Hackathon de Innovación Legal LINXCO",
    place: "1.er lugar",
    category: "Competencia",
    awardedBy: "Asociación Cavelier · Legal Hackers Bogotá",
    occasion: "Hackathon LINXCO 2026 · Universidad Icesi",
    date: "2026",
    recipients: ["Juan Diego Balanta Molina y su equipo"],
    summary: "Primer lugar en la hackathon de innovación legal LINXCO, que se hizo en Icesi.",
    description:
      "La Hackathon de Innovación Legal LINXCO se hizo en la Universidad Icesi gracias a la gestión de la rama con Legal Hackers Bogotá, y IEEE Icesi participó como patrocinador y colaborador, con cerca de COP 3 millones en premios.\n\nEl equipo de Juan Diego Balanta Molina ganó el primer lugar.",
  },
];

/** Premios del más reciente al más antiguo. */
export function sortedAwards(): Award[] {
  return [...awards].sort((a, b) => b.date.localeCompare(a.date));
}

const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/** "2026-12-04" → "4 de diciembre de 2026"; "2026-09" → "septiembre de 2026"; "2026" → "2026". */
export function formatAwardDate(date: string): string {
  const [y, m, d] = date.split("-");
  if (!m) return y;
  const month = MONTHS[Number(m) - 1];
  return d ? `${Number(d)} de ${month} de ${y}` : `${month[0].toUpperCase()}${month.slice(1)} de ${y}`;
}
