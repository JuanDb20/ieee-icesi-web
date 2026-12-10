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
import { loadVtoolsEvents } from "./vtools";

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

  // ── vTools ──
  /** Número del evento en vTools (events.vtools.ieee.org/m/NUMERO). Si lo
   *  pones en un evento de aquí, el mismo evento no se repite desde vTools. */
  vtoolsId?: string;
  /** Página del evento en vTools (la llenan solos los eventos traídos de vTools). */
  vtoolsUrl?: string;
}

// Eventos cargados a mano (con foto, ponentes y textos propios).
const localEvents: EventItem[] = [
  {
    slug: "ieee-nexo-2026",
    title: "IEEE Nexo · Industria y Tecnología 2026",
    date: "2026-12-04T17:30",
    location: "Universidad de La Salle, Carrera 5 # 59A-44, Bogotá",
    description:
      "Encuentro de Industria y Cierre de Año de IEEE Sección Colombia: una noche para conectar con la industria, compartir experiencias y reconocer a quienes hacen grande la comunidad IEEE. Hubo charla de industria, networking profesional y la cena de Premios y Reconocimientos IEEE 2026, donde Juan Diego Balanta Molina, presidente de la rama Icesi, recibió el primer lugar como Voluntario Estudiantil Ejemplar.",
    image: "/events/ieee-nexo-2026.jpg",
    type: "Celebración",
    modality: "Presencial",
    organizerName: "IEEE Sección Colombia",
    externalUrl: "https://ieee.org.co",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora. Fecha y lugar salen del afiche oficial.
    slug: "comcom-legacy-2026",
    title: "Com&Com Legacy · 80 años de Computer Society",
    date: "2026-12-05T18:00",
    location: "Universidad del Norte, Barranquilla",
    description:
      "Ceremonia de cierre organizada por el capítulo conjunto IEEE Computer Society–ComSoc de la Universidad del Norte para celebrar los 80 años de Computer Society, reconocer las contribuciones destacadas del año y honrar el legado de la comunidad. Contó con el apoyo de IEEE Young Professionals Colombian Caribbean Section. La rama Icesi viajó a Barranquilla a representar a Cali junto a la rama de la Universidad del Valle.",
    image: "/events/comcom-legacy-2026.jpg",
    type: "Celebración",
    modality: "Presencial",
    organizerName: "IEEE CS–ComSoc Universidad del Norte",
  },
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
      "El encuentro nacional de las ramas estudiantiles IEEE de Colombia: tres días de conferencias, competencias y formación en liderazgo. La rama Icesi volvió a casa como la mejor rama del Suroccidente y la segunda de Colombia, con reconocimientos a la mejor página web, la mejor foto y la colaboración del año.",
    image: "/events/rnr-2026.jpg",
    type: "Congreso",
    modality: "Presencial",
    organizerName: "IEEE Colombia",
    externalUrl: "https://ieee.org.co/rnr2026/",
    registerUrl:
      "https://www.asistiendo.com/prod/0020101/0397H4S2I4/reg/login.asp?lang=es&id=000001A0U3M4G7C0V2H4K9V8U2Y9A5H4S2I4",
    registerDeadline: "2026-08-18T23:59",
    bannerDesktop: "/banners/rnr2026-desktop.jpg",
    bannerMobile: "/banners/rnr2026-movil.jpg",
  },
  {
    // Evento de IEEE Región 9. Fechas y sede: r9.ieee.org/sbrm (29–31 oct 2026,
    // campus de la Universidad de Guadalajara). Fotos: src/assets/events/sbrm-2026-guadalajara/
    slug: "sbrm-2026-guadalajara",
    title: "SBRM 2026 · Guadalajara",
    date: "2026-10-29T08:00",
    endDate: "2026-10-31T18:00",
    location: "Universidad de Guadalajara, Guadalajara (México)",
    description:
      "La XXIX Reunión Regional de Ramas Estudiantiles (SBRM) de IEEE Región 9, el encuentro de líderes estudiantiles de Latinoamérica y el Caribe. La rama Icesi viajó a Guadalajara a representar a Colombia: formación en liderazgo, la feria de ramas y de países, y contacto con voluntarios de toda la región.",
    image: "/events/sbrm-2026-guadalajara.jpg",
    type: "Congreso",
    modality: "Presencial",
    organizerName: "IEEE Región 9",
    externalUrl: "https://r9.ieee.org/sbrm/",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora y lugar exacto. Verificado solo que es
    // el viernes 14 de agosto de 2026. Es un evento de la rama entera, no de
    // un capítulo, por eso no lleva `organizers`.
    slug: "integracion-ieee",
    title: "Integración IEEE",
    date: "2026-08-14T15:00",
    location: "Universidad Icesi, Cali",
    description:
      "Espacio para fortalecer la relación entre los miembros nuevos y los antiguos de la rama.",
    image: "/events/integracion-ieee.jpg",
    type: "Encuentro",
    modality: "Presencial",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora y lugar exacto. Lo único verificado es
    // la fecha (28 de agosto de 2026, viernes) y que lo organiza Computer
    // Society. Ajusta `date` y `location` cuando tengas los datos.
    slug: "charla-techx",
    title: "Charla TechX + Computer Society",
    date: "2026-08-28T15:00",
    location: "Universidad Icesi, Cali",
    description:
      "Evento académico con invitado especial y fortalecimiento técnico, de la mano de Computer Society.",
    image: "/events/charla-techx.jpg",
    type: "Charla",
    modality: "Presencial",
    organizers: ["cs"],
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora y lugar. Verificado que es el jueves
    // 10 de septiembre de 2026, víspera del RNR (que arranca el 11 a las
    // 08:00 en Rionegro): de ahí que sea la preparación del viaje.
    slug: "integracion-pre-rnr",
    title: "Integración Pre-RNR",
    date: "2026-09-10T16:00",
    location: "Universidad Icesi, Cali",
    description:
      "La víspera del viaje a Rionegro. Un espacio de convivencia para que quienes representarán a la rama en la Reunión Nacional de Ramas se conozcan antes de salir, se cierre la logística del desplazamiento y el grupo llegue al encuentro como equipo y no como un conjunto de desconocidos.",
    image: "/events/integracion-pre-rnr.jpg",
    type: "Encuentro",
    modality: "Presencial",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora exacta y salón. Verificado que es el
    // martes 22 de septiembre de 2026. "Interno" = dirigido a los miembros
    // de la rama, no abierto al público.
    slug: "taller-habilidades-blandas",
    title: "Taller interno de habilidades blandas",
    date: "2026-09-22T15:00",
    location: "Universidad Icesi, Cali",
    description:
      "Taller para los miembros de la rama enfocado en las habilidades que no se aprenden en clase pero deciden una carrera: comunicación, liderazgo y oratoria. Pensado para quienes presentan proyectos, coordinan equipos o hablan en público en nombre de la rama.",
    image: "/events/taller-habilidades-blandas.jpg",
    type: "Taller",
    modality: "Presencial",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora, lugar y cómo se participa (valor de
    // inscripción, si se juega por equipos o individual, cuántos cupos).
    // Verificado que es el viernes 25 de septiembre de 2026.
    slug: "torneo-fifa",
    title: "Torneo FIFA",
    date: "2026-09-25T15:00",
    location: "Universidad Icesi, Cali",
    description:
      "Torneo de FIFA cuya recaudación va directo a financiar las actividades de la rama: talleres, materiales y la participación en encuentros nacionales. Una tarde de consola, tabla de posiciones y rivalidad sana entre estudiantes de ingeniería, donde competir es también aportar.",
    image: "/events/torneo-fifa.jpg",
    type: "Torneo",
    modality: "Presencial",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora y lugar. Verificado que es el martes
    // 6 de octubre de 2026. Lo que conmemora sale del sitio oficial
    // (ieeeday.org): la reunión de 1884 que dio origen al AIEE.
    slug: "ieee-day-2026",
    title: "IEEE Day 2026",
    date: "2026-10-06T10:00",
    location: "Universidad Icesi, Cali",
    description:
      "La celebración mundial del aniversario de IEEE, que conmemora la primera vez que ingenieros de distintos países se reunieron a compartir sus ideas técnicas, en 1884. Cada octubre las ramas de todo el planeta lo celebran a la vez, y esta es la celebración principal del año para la rama.",
    image: "/events/ieee-day2026.jpg",
    type: "Celebración",
    modality: "Presencial",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora y lugar. Verificado que es el viernes
    // 16 de octubre de 2026.
    slug: "taller-linkedin",
    title: "Taller «Construye tu LinkedIn»",
    date: "2026-10-16T15:00",
    location: "Universidad Icesi, Cali",
    description:
      "Taller práctico para que los miembros de la rama construyan un perfil profesional que resista una búsqueda real: qué contar en el titular y el resumen, cómo describir proyectos y voluntariados de IEEE para que digan algo a un reclutador, y qué hace que un perfil aparezca en las búsquedas. Se sale con el perfil trabajado, no con apuntes.",
    image: "/events/taller-linkedin.jpg",
    type: "Taller",
    modality: "Presencial",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: hora, lugar y en qué consiste la premiación
    // (categorías, premios). Verificado que es el viernes 30 de octubre.
    slug: "concurso-disfraces-halloween",
    title: "Concurso de disfraces IEEE Halloween",
    date: "2026-10-30T15:00",
    location: "Universidad Icesi, Cali",
    description:
      "Actividad de integración con premiación: la rama celebra Halloween con un concurso de disfraces abierto a sus miembros. Una excusa para que quienes se conocen solo de los talleres compartan en otro plano, y de paso ver cuánto ingenio se puede aplicar a algo que no es un proyecto.",
    image: "/events/concurso-disfraces-halloween.jpg",
    type: "Celebración",
    modality: "Presencial",
  },
  {
    // Hackathon de la Interledger Foundation con la Universidad Icesi. NO es
    // un evento de la rama: se anuncia porque es una competencia abierta a
    // estudiantes, con premios y entrada gratuita.
    //
    // ⚠️ PENDIENTE: el enlace de postulación (el póster lo trae en un QR que
    // no se puede leer) y confirmar las fechas — a 9 de agosto de 2026 el
    // sitio de Interledger no lista todavía la edición de Cali.
    slug: "student-hack-cali",
    title: "Student Hack Cali — Open Payments Hackathon",
    date: "2026-09-14T08:00",
    endDate: "2026-09-15T18:00",
    location: "Universidad Icesi, Cali",
    description:
      "Veinticuatro horas para construir un prototipo de pago funcional sobre tecnología abierta. Equipos de hasta 4 personas, mentores acompañando, 5.000 USD en premios y entrada gratuita: solo hay que llevar el portátil y una idea propia de hacia dónde va el futuro de los pagos.",
    image: "/events/student-hack-cali.jpg",
    type: "Hackathon",
    modality: "Presencial",
    organizerName: "Interledger Foundation · Universidad Icesi",
    externalUrl: "https://interledger.org/hackathons",
    registerDeadline: "2026-08-31T23:59",
  },
  {
    // ⚠️ PENDIENTE DE CONFIRMAR: la fecha exacta. El material anuncia la
    // "Fase 5 — Transición y cierre" del 2 al 13 de noviembre, con la
    // convocatoria del 2 al 6 y las elecciones el 11 y 12; la Noche IEEE
    // cierra la fase, así que se asume el viernes 13. Falta la hora y el lugar.
    slug: "noche-ieee-2026",
    title: "Noche IEEE 2026",
    date: "2026-11-13T18:00",
    location: "Universidad Icesi, Cali",
    description:
      "La clausura del semestre: premiación a los mejores miembros y a los eventos del año, entrega de certificados, fotografías oficiales y presentación de la Junta Directiva 2027 elegida días antes. El cierre de un periodo y el relevo hacia el siguiente, en una sola noche.",
    image: "/events/noche-ieee-2026.jpg",
    type: "Celebración",
    modality: "Presencial",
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

// Todos los eventos del sitio: los de arriba + los de vTools que no estén
// ya aquí (ver src/data/vtools.ts). Se consulta vTools una vez al compilar.
export const events: EventItem[] = [...localEvents, ...(await loadVtoolsEvents(localEvents))];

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
