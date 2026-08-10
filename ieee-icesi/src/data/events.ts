// ============================================
// DATOS DE EVENTOS — IEEE ICESI
// ============================================
// Cada evento tiene una fecha. El sitio clasifica SOLO entre
// "próximos" y "pasados" comparando esa fecha con la fecha de hoy.
// No hay que mover eventos a mano: cuando pasa la fecha, el evento
// se convierte en "pasado" automáticamente.
//
// ─────────────────────────────────────────────────────────────
// CÓMO AGREGAR UN EVENTO:
//   Añade un objeto al array `events` con estos campos:
//
//   OBLIGATORIOS:
//     - slug:        id único para la URL (/events/mi-evento)
//     - title:       nombre del evento
//     - date:        fecha/hora ISO "AAAA-MM-DDTHH:mm" (define próximo/pasado)
//     - location:    dónde se realiza
//     - description: resumen corto (1-2 frases)
//     - image:       ruta de la foto. Pon la imagen en public/events/ y
//                    escribe aquí "/events/nombre.jpg". El nombre lo eliges
//                    tú, solo debe coincidir con el archivo.
//
//   OPCIONALES (omítelos si no aplican):
//     - type:        "Conferencia" | "Taller" | "Panel" | etc. (badge)
//     - modality:    "Presencial" | "Virtual" | "Híbrido"
//     - organizers:  lista de slugs de capítulos (deben existir en
//                    chapters.ts). Ej: ["wie", "cs"] → muestra sus logos.
//     - speakers:    lista de ponentes. Cada uno { name, role, topic?, photo? }
//                    Siempre es lista, aunque solo haya una persona.
//     - capacity:    número de cupos totales (ej. 120 → "120 cupos")
//     - registerUrl: enlace de inscripción
//     - rating:      calificación 1-5 para eventos YA pasados (ej. 4.7).
//                    Es MANUAL: sale de tabular las encuestas post-evento.
// ─────────────────────────────────────────────────────────────
// By: Majumashe - WebMaster 2026

export interface EventSpeaker {
  name: string;
  role: string; // cargo o perfil profesional
  topic?: string; // título de su charla, si la tuvo
  photo?: string; // ruta en public/, ej. "/events/speakers/marcela-sabogal.png"
}

export interface EventItem {
  slug: string;
  title: string;
  date: string; // ISO: "AAAA-MM-DDTHH:mm"
  location: string;
  description: string;
  image: string;
  // Opcionales
  type?: string;
  modality?: "Presencial" | "Virtual" | "Híbrido";
  organizers?: string[]; // slugs de chapters.ts
  /**
   * Ponentes del evento. Es una LISTA aunque haya uno solo: eventos como
   * Ellas Transforman tuvieron siete, y con un campo único no cabían.
   */
  speakers?: EventSpeaker[];
  capacity?: number;
  registerUrl?: string;
  rating?: number; // 1-5, para eventos pasados (manual, sale de encuestas)
  registered?: number; // inscritos actuales (manual, para la stat del header)
  // Banners para el componente destacado (imágenes que hace marketing):
  //   Desktop 1920×480 px · Móvil 1080×1080 px · JPG/PNG/WebP < 300 KB
  //   Van en public/banners/. Dejar zona despejada para countdown + botón.
  bannerDesktop?: string; // ej. "/banners/hackathon-desktop.jpg"
  bannerMobile?: string; // ej. "/banners/hackathon-movil.jpg"

  /**
   * true → este es el evento que sale en el banner grande (home y /events).
   * Marca solo UNO. Si marcas varios se usa el primero de la lista.
   * Antes el banner estaba fijado a un slug dentro del código; ahora se
   * decide desde aquí, sin tocar ningún .astro.
   */
  featured?: boolean;

  /** Último día para inscribirse. El countdown del banner apunta AQUÍ si existe
   *  (es la fecha que urge), y no a la del evento. Formato "AAAA-MM-DDTHH:mm". */
  registerDeadline?: string;

  /** Día de cierre, para eventos de varios días. Solo alimenta los datos
   *  estructurados de Google; la web sigue usando `date` para ordenar. */
  endDate?: string;

  // ── Eventos que NO organiza la rama (congresos IEEE, convocatorias…) ──
  /** Sitio oficial del evento. Si está, la página enlaza allí. */
  externalUrl?: string;
  /** Quién lo organiza de verdad. Sin esto, los datos estructurados dirían
   *  que lo organiza la rama, que sería falso. Ej. "IEEE Colombia". */
  organizerName?: string;
}

// ⚠️ Estos son eventos de EJEMPLO. Reemplázalos por los reales.
export const events: EventItem[] = [
  {
    // Evento de IEEE Colombia, NO de la rama. Se anuncia porque es una
    // oportunidad abierta a nuestros miembros. Datos tomados del sitio
    // oficial (ieee.org.co/rnr2026) el 9 de agosto de 2026.
    slug: "rnr-2026",
    title: "Reunión Nacional de Ramas 2026",
    date: "2026-09-11T08:00",
    endDate: "2026-09-13T18:00",
    location: "Rionegro, Antioquia",
    description:
      "El encuentro nacional de las ramas estudiantiles IEEE de Colombia: tres días de conferencias, competencias, formación en liderazgo y contacto con estudiantes de todo el país. Abierto a cualquier miembro IEEE de la rama.",
    image: "/events/rnr-2026.jpg",
    type: "Congreso",
    modality: "Presencial",
    organizerName: "IEEE Colombia",
    externalUrl: "https://ieee.org.co/rnr2026/",
    registerUrl:
      "https://www.asistiendo.com/prod/0020101/0397H4S2I4/reg/login.asp?lang=es&id=000001A0U3M4G7C0V2H4K9V8U2Y9A5H4S2I4",
    registerDeadline: "2026-08-18T23:59",
    featured: true,
    bannerDesktop: "/banners/rnr2026-desktop.jpg",
    bannerMobile: "/banners/rnr2026-movil.jpg",
  },
  // ─────────────────────────────────────────────────────────────
  // EVENTOS REALIZADOS EN 2026
  // Datos tomados del registro de IEEE (vTools). Los "hosts" de allí usan
  // códigos de sociedad: C16 = Computer Society (cs), COM19 = Communications
  // Society (comsoc), WIE = wie. "Icesi University" a secas = la rama.
  // ─────────────────────────────────────────────────────────────
  {
    slug: "wie-day-2026",
    title: "WIE Day Celebration",
    date: "2026-07-04T08:30",
    location: "Cl. 5 #62-00, Cuarto de Legua, Cali",
    description:
      "Iniciativa conjunta de WIE Colombia, Universidad del Valle, Universidad Icesi y Universidad Santiago de Cali. Una jornada completa de talleres, actividades de aprendizaje, integración entre equipos y una visita técnica.",
    image: "/events/wie-day-2026.jpg",
    type: "Encuentro",
    modality: "Presencial",
    organizers: ["wie"],
  },
  {
    slug: "women-research-development",
    title: "Women in Research & Development",
    date: "2026-06-03T08:00",
    location: "Cali, Valle del Cauca",
    description:
      "Muestra de las contribuciones de mujeres en investigación, ingeniería y áreas STEAM: proyectos con perspectiva de género, investigación de punta y visibilidad del liderazgo femenino en ciencia y tecnología.",
    image: "/events/women-research-development.jpg",
    type: "Conferencia",
    modality: "Presencial",
    organizers: ["wie"],
  },
  {
    slug: "legalhack",
    title: "LegalHack",
    date: "2026-05-31T09:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Evento que une el área legal con las tecnologías emergentes: ciberseguridad, el papel de la mujer en el derecho y las normas que deben cumplir los ingenieros.",
    image: "/events/legalhack.jpg",
    type: "Hackathon",
    modality: "Presencial",
    organizers: ["wie", "cs", "comsoc"],
  },
  {
    slug: "proyecto-jace",
    title: "Proyecto JACE — IA y acceso a la justicia",
    date: "2026-05-11T15:00",
    location: "Calle 18 No. 122-135, ICESI",
    description:
      "Arranque del proyecto JACE junto al semillero de Derecho y Transformación Digital de Icesi. Un sistema que permitirá describir un caso en lenguaje natural y recibir orientación inicial sobre posibles acciones legales.",
    image: "/events/proyecto-jace.jpg",
    type: "Reunión",
    modality: "Presencial",
    organizers: ["cs"],
  },
  {
    slug: "bootcamp-directivos-2026",
    title: "Bootcamp de Directivos 2026",
    date: "2026-05-09T08:00",
    location: "Universidad Icesi (sede Cali) · evento multisede",
    description:
      "Entrenamiento nacional para directivos de ramas estudiantiles, consejeros y futuros líderes, en formato simultáneo desde Bogotá, Cali y Medellín. Icesi fue la sede de la zona suroccidente.",
    image: "/events/bootcamp-directivos-2026.jpg",
    type: "Taller",
    modality: "Híbrido",
    organizerName: "IEEE Colombia Section — SAC Team",
    externalUrl: "https://sac.ieee.org.co/inscripcion-bootcamp-2026/",
  },
  {
    slug: "power-bi-workshop",
    title: "Power BI Workshop",
    date: "2026-04-20T12:00",
    location: "Auditorio Carlos Paz (edificio D), ICESI",
    description:
      "Taller práctico dirigido por un experto de la industria: no solo cómo usar Power BI, sino cuándo y dónde aplicarlo para resolver problemas reales de negocio. Entrada libre.",
    image: "/events/power-bi-workshop.jpg",
    type: "Taller",
    modality: "Presencial",
    organizers: ["wie"],
  },
  {
    slug: "ocp-mujeres-ingenieria",
    title: "OCP — Orden, compromiso y pasión",
    date: "2026-03-26T08:00",
    endDate: "2026-03-27T18:00",
    location: "Santiago de Cali, Valle del Cauca",
    description:
      "Espacio para resaltar el papel de la mujer en la ingeniería. El primer día, integración entre capítulos y comunidades académicas; el segundo, orientación vocacional para estudiantes de 10.º y 11.º.",
    image: "/events/ocp-mujeres-ingenieria.jpg",
    type: "Encuentro",
    modality: "Presencial",
    organizers: ["wie"],
  },
  {
    slug: "ia-generativa",
    title: "Inteligencia Artificial Generativa",
    date: "2026-03-10T11:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Charla sobre el pasado, presente y futuro de la inteligencia artificial, y cómo esta tecnología está transformando la industria.",
    image: "/events/ia-generativa.jpg",
    type: "Charla",
    modality: "Presencial",
    organizers: ["cs"],
    speakers: [
      {
        name: "Jose Armando",
        role: "Ponente invitado",
        topic: "Pasado, presente y futuro de la IA",
      },
    ],
  },
  {
    slug: "ellas-transforman",
    title: "Ellas Transforman",
    date: "2026-03-04T09:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Evento de la Facultad Barberi en el marco del Día Internacional de la Mujer: charlas de mujeres líderes en STEM, espacios de discusión y actividades de comunidad para reconocer su papel en la ciencia y la ingeniería.",
    image: "/events/ellas-transforman.jpg",
    type: "Conferencia",
    modality: "Presencial",
    organizers: ["wie"],
    speakers: [
      {
        name: "Olivia González",
        role: "Manager en TuCash",
        topic: "From Data to Impact: Technology as a Driver of Industry Transformation",
      },
      {
        name: "Rocío Segovia",
        role: "Jefa del Departamento de Computación y Sistemas Inteligentes",
        topic: "Trajectory, Leadership, and Transformation in Systems Engineering",
      },
      {
        name: "María Isabel Rivas",
        role: "Directora del programa de Biología",
        topic: "The Evolution of a Life Dedicated to Biology",
      },
      {
        name: "Carolina Mora",
        role: "Directora del programa de Química Farmacéutica",
        topic: "Knowledge as a Fundamental Principle of Success",
      },
      {
        name: "Sandra Castro",
        role: "MSc en Ciencias Químicas, con énfasis en electroquímica",
        topic: "Redefining Potential: The Legacy and Future of Women in Electrochemistry",
      },
      {
        name: "Angélica Burbano",
        role: "Jefa del Departamento de Industria Sostenible",
        topic: "Engineers Who Open Paths: Advancing by Creating Opportunities",
      },
      {
        name: "Juliana Castro",
        role: "Directora del Nodo de Bioeconomía, Biotecnología y Sostenibilidad",
        topic: "Transforming Ideas into Processes that Change the World",
      },
    ],
  },
  {
    slug: "testlab-2026",
    title: "TestLab 2026",
    date: "2026-02-27T09:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Evento académico y profesional sobre aseguramiento de la calidad del software: IA aplicada al testing, automatización de pruebas y uso de datos en procesos de calidad. Organizado con el apoyo de GreenSQA.",
    image: "/events/testlab-2026.jpg",
    type: "Conferencia",
    modality: "Presencial",
    organizers: ["wie", "cs", "comsoc"],
    speakers: [
      {
        name: "Gustavo Valencia",
        role: "Director comercial, 24 años creando soluciones a la medida",
        topic: "Calidad inteligente: cuando innovar rápido deja de ser un riesgo",
      },
      {
        name: "Sandra Gómez",
        role: "PhD en Inteligencia Artificial y profesora en la UPM",
        topic: "IA aplicada que sí funciona: un caso real desde la academia",
      },
      {
        name: "David Lopera",
        role: "Ingeniero de sistemas y arquitecto de innovación",
        topic: "Agentes IA",
      },
      {
        name: "Rodrigo Flores",
        role: "Experto en calidad de software (ISTQB, TMMi)",
        topic: "Calidad bajo estándares: cuando la improvisación deja de ser una opción",
      },
      {
        name: "John Carvajal",
        role: "Chief Data Officer, 30 años en análisis de datos",
        topic: "Datos primero, calidad después: el secreto de un QA impecable",
      },
    ],
  },
  {
    slug: "certificaton-testlab-2026",
    title: "Certificatón TestLab 2026",
    date: "2026-02-25T09:00",
    endDate: "2026-02-28T18:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Jornada intensiva de preparación para las certificaciones ISTQB Foundation Level e ISTQB CT-GenIA, dirigida a estudiantes y profesionales que quieren certificarse en calidad de software.",
    image: "/events/certificaton-testlab-2026.jpg",
    type: "Taller",
    modality: "Presencial",
    organizers: ["cs", "comsoc"],
  },
  {
    slug: "reunion-cs-suroccidente",
    title: "Reunión Computer Society Suroccidente",
    date: "2026-02-19T11:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Encuentro con los capítulos de Computer Society de Univalle y la Universidad Santiago de Cali: beneficios de pertenecer a la sociedad, cómo activar o reactivar un capítulo y asesoría para gestionarlo.",
    image: "/events/reunion-cs-suroccidente.jpg",
    type: "Reunión",
    modality: "Presencial",
    organizers: ["cs"],
    speakers: [
      {
        name: "Marcela Sabogal",
        role: "Presidenta de Computer Society Colombia",
        topic: "Cómo manejar tu capítulo estudiantil Computer Society en la universidad",
        photo: "/events/speakers/marcela-sabogal.png",
      },
    ],
  },
  {
    slug: "charla-azure-datos",
    title: "Ingeniería de datos con Azure",
    date: "2026-02-19T09:00",
    location: "Calle 18 #122-135, ICESI",
    description:
      "Recorrido por el ecosistema de datos de una organización: los roles del ciclo de vida del dato y las arquitecturas modernas de ingesta, almacenamiento, transformación y análisis en la nube con Microsoft Azure.",
    image: "/events/charla-azure-datos.jpg",
    type: "Charla",
    modality: "Presencial",
    organizers: ["cs", "comsoc"],
    speakers: [
      {
        name: "Marcela Sabogal",
        role: "Presidenta de Computer Society Colombia",
        topic: "Ingeniería de datos con Azure",
        photo: "/events/speakers/marcela-sabogal.png",
      },
    ],
  },

  // ── Eventos de 2025 ──
  {
    slug: "rnr-bucaramanga",
    title: "Reunión Nacional de Ramas 2025",
    date: "2025-09-05T09:00",
    location: "Bucaramanga, Santander",
    description: "Representamos a ICESI en el encuentro nacional de ramas estudiantiles IEEE.",
    image: "/events/rnr.jpg",
    type: "Encuentro",
    modality: "Presencial",
    rating: 4.8,
  },
  {
    slug: "ieee-day-2025",
    title: "IEEE Day 2025",
    date: "2025-10-07T14:00",
    location: "Plazoleta central, ICESI",
    description: "Celebramos el día mundial de IEEE con actividades para toda la comunidad.",
    image: "/events/ieee-day.jpg",
    type: "Celebración",
    modality: "Presencial",
    rating: 4.5,
  },
];

// ============================================
// HELPERS: clasifican y ordenan los eventos solos
// ============================================

/** Eventos futuros (fecha >= hoy), ordenados del más próximo al más lejano. */
export function getUpcomingEvents(): EventItem[] {
  const now = new Date();
  return events
    .filter((e) => new Date(e.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

/** Eventos pasados (fecha < hoy), ordenados del más reciente al más antiguo. */
export function getPastEvents(): EventItem[] {
  const now = new Date();
  return events
    .filter((e) => new Date(e.date) < now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
