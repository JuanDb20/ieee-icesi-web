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
//     - speaker:     { name, role, photo? } — ponente, si aplica
//     - capacity:    número de cupos totales (ej. 120 → "120 cupos")
//     - registerUrl: enlace de inscripción
//     - rating:      calificación 1-5 para eventos YA pasados (ej. 4.7).
//                    Es MANUAL: sale de tabular las encuestas post-evento.
// ─────────────────────────────────────────────────────────────
// By: Majumashe - WebMaster 2026

export interface EventSpeaker {
  name: string;
  role: string;
  photo?: string; // ruta en public/, ej. "/events/speakers/elena.jpg"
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
  speaker?: EventSpeaker;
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
  {
    slug: "ia-generativa",
    title: "IA Generativa en la Ingeniería",
    date: "2026-07-12T10:00",
    location: "Auditorio Central, ICESI",
    description: "Cómo la IA generativa está transformando la práctica de la ingeniería.",
    image: "/events/ia-generativa.jpg",
    type: "Conferencia",
    modality: "Presencial",
    organizers: ["cs", "cis"],
    speaker: {
      name: "Dra. Elena Ramírez",
      role: "Investigadora en ML",
      photo: "/events/speakers/elena.jpg",
    },
    capacity: 120,
    registerUrl: "https://forms.gle/ejemplo",
  },
  {
    slug: "mujeres-ingenieria",
    title: "Panel: Mujeres que Transforman la Ingeniería",
    date: "2026-11-03T10:00",
    location: "Auditorio DeLima, ICESI",
    description: "Un panel inspirador con mujeres líderes en distintas ramas de la ingeniería.",
    image: "/events/mujeres-ingenieria.jpg",
    type: "Panel",
    modality: "Presencial",
    organizers: ["wie"],
    capacity: 80,
    registerUrl: "https://forms.gle/ejemplo",
  },
  {
    slug: "taller-arduino",
    title: "Taller de Arduino desde cero",
    date: "2026-08-20T16:00",
    location: "Laboratorio de Electrónica, ICESI",
    description: "Aprende a programar tu primer microcontrolador con proyectos prácticos.",
    image: "/events/arduino.jpg",
    type: "Taller",
    modality: "Presencial",
    organizers: ["cs"],
    capacity: 30,
    registerUrl: "https://forms.gle/ejemplo",
    bannerDesktop: "/banners/arduino-desktop.png", // Evento destacdo
    bannerMobile: "/banners/arduino-movil.png",
  },
  // ── Eventos pasados de ejemplo (fecha anterior a hoy) ──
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
