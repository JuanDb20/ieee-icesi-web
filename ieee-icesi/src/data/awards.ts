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
//     - occasion:    en qué evento se entregó ("Reunión Nacional de Ramas 2026")
//     - venue:       el lugar ("Recinto Quirama, Rionegro (Antioquia)")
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
  venue?: string;
  date: string;
  recipients: string[];
  summary: string;
  description: string;
  chapter?: string;
  event?: string;
}

const RNR = "Reunión Nacional de Ramas (RNR) 2026";
const QUIRAMA = "Recinto Quirama, Rionegro (Antioquia)";
const SAC = "Comité de Actividades Estudiantiles (SAC) de IEEE Sección Colombia";

export const awards: Award[] = [
  {
    slug: "lidera-2026-conecta-comunidad",
    title: "Premios Lidera 2026 · Conecta y Construye Comunidad",
    place: "1.er puesto",
    category: "Rama",
    awardedBy: "Universidad Icesi · Decanatura de Innovación Educativa y Consejo Estudiantil",
    occasion: "Premios Lidera 2026",
    venue: "Universidad Icesi, Cali",
    date: "2026-11",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "Primer puesto entre todos los grupos estudiantiles de Icesi en la categoría Conecta y Construye Comunidad.",
    description:
      "Los Premios Lidera reconocen a los grupos estudiantiles de la Universidad Icesi; en ellos compiten todos los grupos de la universidad. IEEE Icesi ganó el primer puesto en la categoría Conecta y Construye Comunidad, que premia liderar para articular personas y propósitos.\n\nEl diploma lo otorgaron la Decanatura de Innovación Educativa y Fortalecimiento del PEI, la Coordinación de Experiencia Estudiantil y el Consejo Estudiantil, por la destacada participación y liderazgo de la rama.",
  },
  {
    slug: "rnr-2026-rama-suroccidente",
    title: "Mejor rama estudiantil del Suroccidente",
    place: "1.er lugar",
    category: "Rama",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "La rama quedó primera entre las ramas estudiantiles del suroccidente del país.",
    description:
      "En el ranking de ramas de la Reunión Nacional de Ramas 2026, la Rama Estudiantil IEEE Icesi quedó en el primer lugar del Suroccidente.\n\nEl resultado recoge el trabajo de todo el año: eventos como TestLab y LegalHack, la reorganización de la rama en capítulos técnicos y grupos de afinidad, y el crecimiento de la comunidad.",
  },
  {
    slug: "rnr-2026-rama-ejemplar",
    title: "Rama Ejemplar del Año 2026",
    place: "2.º puesto",
    category: "Rama",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "Segunda rama ejemplar del país, entre todas las ramas estudiantiles IEEE de Colombia.",
    description:
      "El SAC de IEEE Colombia entregó a la Rama Icesi el segundo puesto como Rama Ejemplar del Año 2026. El reconocimiento destaca su gestión y su compromiso con actividades académicas, profesionales y sociales que fortalecen a la comunidad IEEE y tienen impacto más allá de la universidad.",
  },
  {
    slug: "testlab-2026-mejor-evento",
    title: "Mejor Evento del Año 2026",
    place: "1.er puesto",
    category: "Evento",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi", "Equipo organizador de TestLab 2026"],
    summary: "TestLab 2026 fue elegido el mejor evento del año de las ramas IEEE de Colombia.",
    description:
      "TestLab 2026 reunió a cerca de 350 asistentes y a unas 18 empresas alrededor de la calidad de software: IA aplicada al testing, automatización de pruebas y uso de datos en procesos de calidad. Se hizo con GreenSQA y el Departamento de Ingeniería de Sistemas de la Universidad Icesi.\n\nEn la Reunión Nacional de Ramas 2026 recibió el primer puesto como Mejor Evento del Año, con certificado y placa, por crear un espacio que inspira, forma y conecta a estudiantes y profesionales.",
    event: "testlab-2026",
  },
  {
    slug: "rnr-2026-colaboracion-legendario",
    title: "Colaboración Legendario 2026",
    place: "2.º puesto",
    category: "Rama",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "Reconocimiento a la cooperación entre ramas estudiantiles de distintas universidades.",
    description:
      "Este reconocimiento destaca las iniciativas en las que ramas de distintas universidades trabajan juntas para llegar a más estudiantes y crear experiencias que ninguna habría logrado sola. La Rama Icesi obtuvo el segundo puesto.\n\nEn 2026 la rama organizó con las ramas de Univalle y la Universidad Santiago de Cali la IEEE Week Suroccidente, y fue sede del Bootcamp de Directivos IEEE Colombia para las ramas del suroccidente.",
  },
  {
    slug: "voluntario-del-ano-2026",
    title: "Voluntario Estudiantil Ejemplar 2026 · IEEE Colombia",
    place: "1.er lugar",
    category: "Voluntariado",
    awardedBy: "IEEE Sección Colombia",
    occasion: "IEEE Nexo · Industria y Tecnología 2026 (Premios IEEE 2026)",
    venue: "Universidad de La Salle, Bogotá",
    event: "ieee-nexo-2026",
    date: "2026-12-04",
    recipients: ["Juan Diego Balanta Molina, presidente de la rama"],
    summary: "El presidente de la rama fue elegido el voluntario estudiantil ejemplar del país.",
    description:
      "IEEE Sección Colombia otorgó a Juan Diego Balanta Molina el primer lugar del Premio Voluntario Estudiantil Ejemplar 2026, en reconocimiento a su destacada participación, liderazgo y compromiso voluntario en el desarrollo de iniciativas estudiantiles de la sección. El certificado se entregó el 4 de diciembre de 2026 en la Universidad de La Salle, en Bogotá.\n\nEl premio reconoce su trabajo como presidente: la reestructuración de la rama en capítulos y grupos de afinidad, la apertura del capítulo Computer Society, y eventos como TestLab, LegalHack, Ellas Transforman y el Bootcamp de Directivos IEEE Colombia 2026, del que Icesi fue sede para el suroccidente.",
  },
  {
    slug: "rnr-2026-mejor-pagina-web",
    title: "Mejor Página Web de Rama Estudiantil 2026",
    place: "2.º lugar",
    category: "Rama",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi", "María Juliana Marín Shek, WebMaster"],
    summary: "ieeeicesi.com quedó segunda entre las páginas web de las ramas del país.",
    description:
      "La página de la rama, ieeeicesi.com, obtuvo el segundo lugar como Mejor Página Web de Rama Estudiantil 2026. El reconocimiento premia una plataforma que representa con profesionalismo la identidad de la rama, facilita el acceso a la información y fortalece su presencia digital dentro de la comunidad IEEE.",
  },
  {
    slug: "rnr-2026-wie-pagina-web",
    title: "Mejor Página Web de Capítulo o Grupo de Afinidad 2026",
    place: "3.er lugar",
    category: "Capítulo",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["IEEE Women in Engineering Icesi"],
    summary: "La página de WIE Icesi quedó tercera entre los capítulos y grupos de afinidad del país.",
    description:
      "El grupo de afinidad Women in Engineering de Icesi obtuvo el tercer lugar como Mejor Página Web de Capítulo o Grupo de Afinidad 2026, entre todos los capítulos y grupos de afinidad IEEE de Colombia.",
    chapter: "wie",
  },
  {
    slug: "rnr-2026-mejor-foto",
    title: "Mejor Foto No Técnica 2026",
    place: "3.er lugar",
    category: "Competencia",
    awardedBy: SAC,
    occasion: RNR,
    venue: QUIRAMA,
    date: "2026-09",
    recipients: ["Rama Estudiantil IEEE Universidad Icesi"],
    summary: "Tercer lugar en la categoría de fotografía no técnica de la RNR 2026.",
    description:
      "Esta categoría premia las fotos que muestran el lado humano de la rama: momentos de compañerismo, intercambio cultural y networking que fortalecen el sentido de pertenencia a la comunidad IEEE. La Rama Icesi obtuvo el tercer lugar.",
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
