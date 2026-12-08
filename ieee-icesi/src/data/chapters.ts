// ============================================
// DATOS DE CAPÍTULOS — IEEE ICESI
// Cada capítulo con su slug (URL), nombre, logo, COLOR DE MARCA
// y el contenido que se muestra en /chapters y /chapters/[slug].
// Los logos se importan (Astro los optimiza), no son strings.
// ============================================
//
// ─────────────────────────────────────────────────────────────
// CÓMO EDITAR UN CAPÍTULO:
//   Todo el contenido de la página de un capítulo sale de aquí.
//   No hay que tocar ningún .astro para cambiar textos o colores.
//
//   accent / accentDark → el color de marca del capítulo.
//     Tiñe la navbar (link activo, botón "Únete ya", línea inferior),
//     el hero, los botones y los acentos de TODA su página.
//     accent      = versión para modo claro (debe contrastar con blanco)
//     accentDark  = versión para modo oscuro (más luminosa)
//     accent2     = segundo color, solo para degradados
//   Los colores salen de la identidad oficial de cada sociedad y de los logos
//   de Icesi del capítulo (OneDrive → Logos IEEE ICESI): WIE PMS 526, CS naranja
//   del logo + azul IEEE, ComSoc azul del logo + PMS 3135, CIS azul del logo,
//   PES verdes del logo, AESS azul del logo + gris IEEE (Cool Gray 9).
//
//   art → qué ilustración SVG usa (ver src/components/chapters/ChapterArt.astro).
//     Valores: "tower" | "signal" | "network" | "code" | "neural" | "orbit"
//
//   activities → "Qué hacemos": lo que un estudiante haría si se une.
//   projects   → proyectos concretos, lo que engancha de verdad.
//   focus      → áreas técnicas, se muestran como chips.
//   stats      → números del hero. DEBEN ser verificables: los de miembros
//                salen del reporte de membresías de IEEE. El número de
//                eventos NO se escribe aquí: lo calcula la página contando
//                los de events.ts, y si es cero no se muestra.
//
//   ⚠️ El contenido de abajo es una PRIMERA VERSIÓN redactada como
//   punto de partida. Revísalo con cada capítulo y ajústalo.
// ─────────────────────────────────────────────────────────────
//
// By: Majumashe - WebMaster 2026

// El tipo ImageMetadata es lo que Astro devuelve al importar una imagen.
import type { ImageMetadata } from "astro";
import { BRANCH } from "./branch";

import aes from "../assets/brand/logos/aes.svg";
import ci from "../assets/brand/logos/ci.svg";
import comsoc from "../assets/brand/logos/comsoc.svg";
import cs from "../assets/brand/logos/cs.svg";
import pes from "../assets/brand/logos/pes.svg";
import wie from "../assets/brand/logos/wie.svg";

/** Ilustraciones disponibles en ChapterArt.astro */
export type ChapterArt = "tower" | "signal" | "network" | "code" | "neural" | "orbit";

export interface ChapterActivity {
  title: string;
  text: string;
  /** Icono de la lista fija de ChapterArt.astro (ver `activityIcons`) */
  icon: "wrench" | "mic" | "users" | "trophy" | "book" | "rocket";
}

export interface ChapterProject {
  title: string;
  text: string;
  /** Etiqueta corta: estado o categoría. Ej. "En curso", "2025" */
  tag: string;
}

export interface ChapterStat {
  value: string;
  label: string;
}

export interface Chapter {
  slug: string; // para la URL: /chapters/pes
  name: string; // nombre corto mostrado
  fullName: string; // nombre completo (para SEO y títulos)
  logo: ImageMetadata; // logo importado

  // ── Marca del capítulo ──
  accent: string; // color en modo claro
  accentDark: string; // color en modo oscuro
  accent2: string; // segundo color (degradados)
  art: ChapterArt; // ilustración del hero y la tarjeta

  // ── Contenido ──
  tagline: string; // una frase que engancha (tarjeta + hero)
  description: string; // párrafo de presentación (página del capítulo)
  focus: string[]; // áreas técnicas → chips
  activities: ChapterActivity[]; // "Qué hacemos"
  projects: ChapterProject[]; // "En qué estamos trabajando"
  stats: ChapterStat[]; // números del hero

  // ── Estado ──
  /** "capitulo" = capítulo técnico (sociedad IEEE); "afinidad" = grupo de afinidad (WIE). */
  kind: "capitulo" | "afinidad";
  /** "activo" = registrado en IEEE; "en-apertura" = en proceso de apertura. */
  status: "activo" | "en-apertura";
}

export const chapters: Chapter[] = [
  {
    slug: "pes",
    name: "PES",
    fullName: "Power & Energy Society",
    logo: pes,
    accent: "#205830",
    accentDark: "#8dbb5a",
    accent2: "#709840",
    art: "tower",
    tagline: "La energía que mueve una ciudad, diseñada desde un salón de clase.",
    description:
      "En PES trabajamos con lo que hace que todo lo demás funcione: la red eléctrica. Desde cómo se transporta la energía desde una hidroeléctrica hasta tu casa, hasta cómo integrar paneles solares sin tumbar el sistema. Si te interesan las energías renovables, la eficiencia energética o simplemente entender por qué se va la luz, este es tu lugar.",
    focus: [
      "Energías renovables",
      "Redes inteligentes",
      "Sistemas de potencia",
      "Movilidad eléctrica",
      "Eficiencia energética",
    ],
    activities: [
      {
        icon: "wrench",
        title: "Laboratorios de potencia",
        text: "Armamos y medimos circuitos reales: transformadores, protecciones y control de motores.",
      },
      {
        icon: "rocket",
        title: "Visitas técnicas",
        text: "Vamos a subestaciones y plantas de generación a ver en operación lo que estudiamos en clase.",
      },
      {
        icon: "mic",
        title: "Charlas con la industria",
        text: "Ingenieros de EPSA, Celsia y XM cuentan cómo es el trabajo real en el sector energético.",
      },
    ],
    projects: [
      {
        tag: "En curso",
        title: "Microrred solar del campus",
        text: "Dimensionamiento de un arreglo fotovoltaico para alimentar un bloque de la universidad.",
      },
      {
        tag: "En curso",
        title: "Monitor de consumo",
        text: "Medidores conectados que grafican en tiempo real cuánta energía gasta cada laboratorio.",
      },
    ],
    kind: "capitulo",
    status: "en-apertura",
    stats: [
      { value: String(BRANCH.societyMembers.pes), label: "Miembros IEEE" },
      { value: "2", label: "Proyectos abiertos" },
    ],
  },
  {
    slug: "comsoc",
    name: "ComSoc",
    fullName: "Communications Society",
    logo: comsoc,
    accent: "#004c70",
    accentDark: "#4fb3d9",
    accent2: "#008eaa",
    art: "signal",
    tagline: "Todo lo que viaja por el aire y nadie ve: eso es lo que estudiamos.",
    description:
      "ComSoc es el capítulo de las telecomunicaciones. Antenas, fibra óptica, redes 5G, protocolos, satélites. Trabajamos con lo que conecta al mundo: cómo se codifica una señal, cómo viaja miles de kilómetros y cómo llega intacta al otro lado. Si alguna vez te preguntaste cómo funciona realmente el WiFi, empieza por aquí.",
    focus: [
      "Redes 5G",
      "Antenas y RF",
      "Fibra óptica",
      "IoT",
      "Protocolos de red",
      "Radio definida por software",
    ],
    activities: [
      {
        icon: "wrench",
        title: "Taller de antenas",
        text: "Diseñamos, construimos y medimos antenas caseras con analizador de espectro.",
      },
      {
        icon: "book",
        title: "Certificaciones de redes",
        text: "Grupos de estudio para CCNA y fundamentos de redes, con acompañamiento entre pares.",
      },
      {
        icon: "users",
        title: "Radioafición",
        text: "Sesiones de radio definida por software: capturar y decodificar señales reales del espectro.",
      },
    ],
    projects: [
      {
        tag: "En curso",
        title: "Estación receptora de satélites",
        text: "Antena y SDR para recibir imágenes meteorológicas de satélites NOAA en vivo desde el campus.",
      },
      {
        tag: "2025",
        title: "Mapa de cobertura del campus",
        text: "Medición sistemática de señal WiFi y celular para encontrar las zonas muertas de ICESI.",
      },
    ],
    kind: "capitulo",
    status: "activo",
    stats: [
      { value: String(BRANCH.societyMembers.comsoc), label: "Miembros IEEE" },
      { value: "2", label: "Proyectos abiertos" },
    ],
  },
  {
    slug: "wie",
    name: "WIE",
    fullName: "Women in Engineering",
    logo: wie,
    accent: "#68217a",
    accentDark: "#b57cc9",
    accent2: "#981e97",
    art: "network",
    tagline: "Ingeniería con más voces. Y con las voces que faltan.",
    description:
      "WIE trabaja para que más mujeres entren, se queden y lideren en ingeniería. No es un espacio solo para mujeres: es un espacio para todas las personas que quieren que la ingeniería deje de perder talento por el camino. Hacemos mentorías, talleres técnicos, y traemos a mujeres que ya están donde muchas quieren llegar.",
    focus: ["Mentoría", "Liderazgo", "Equidad en STEM", "Divulgación", "Desarrollo profesional"],
    activities: [
      {
        icon: "users",
        title: "Programa de mentoría",
        text: "Cada estudiante de primeros semestres se empareja con una mentora de semestres avanzados o egresada.",
      },
      {
        icon: "mic",
        title: "Ciclo de charlas",
        text: "Ingenieras de la industria y la academia cuentan su trayectoria real, con obstáculos incluidos.",
      },
      {
        icon: "trophy",
        title: "Talleres en colegios",
        text: "Llevamos actividades de robótica y programación a colegios de Cali para niñas de bachillerato.",
      },
    ],
    projects: [
      {
        tag: "En curso",
        title: "Red de mentoría WIE",
        text: "Emparejamiento estructurado con seguimiento semestral y encuentros mensuales.",
      },
      {
        tag: "Anual",
        title: "WIE Day ICESI",
        text: "Jornada abierta con panel, talleres simultáneos y feria de oportunidades para estudiantes.",
      },
    ],
    kind: "afinidad",
    status: "activo",
    stats: [
      { value: String(BRANCH.societyMembers.wie), label: "Miembros IEEE" },
      { value: "12", label: "Mentorías activas" },
    ],
  },
  {
    slug: "cs",
    name: "CS",
    fullName: "Computer Society",
    logo: cs,
    accent: "#f8981d",
    accentDark: "#f8a63a",
    accent2: "#00629b",
    art: "code",
    tagline: "Del `hola mundo` al sistema que aguanta mil usuarios.",
    description:
      "Computer Society es donde se junta la gente que programa. Desarrollo de software, arquitectura, ciberseguridad, sistemas distribuidos. Hacemos hackathones, grupos de estudio y proyectos que de verdad se despliegan. Si quieres aprender lo que no alcanza a caber en el plan de estudios, aquí pasa.",
    focus: [
      "Desarrollo de software",
      "Ciberseguridad",
      "Cloud & DevOps",
      "Bases de datos",
      "Open source",
    ],
    activities: [
      {
        icon: "trophy",
        title: "Hackathones",
        text: "Organizamos y competimos: 48 horas para llevar una idea de cero a un prototipo funcionando.",
      },
      {
        icon: "book",
        title: "Grupos de estudio",
        text: "Sesiones semanales de estructuras de datos, algoritmos y preparación para entrevistas técnicas.",
      },
      {
        icon: "wrench",
        title: "Capture The Flag",
        text: "Retos de ciberseguridad en equipo: explotación, criptografía y análisis forense.",
      },
    ],
    projects: [
      {
        tag: "En curso",
        title: "Sitio web de la rama",
        text: "Este mismo sitio. Astro, Tailwind y despliegue continuo, mantenido por estudiantes.",
      },
      {
        tag: "En curso",
        title: "Bot de la comunidad",
        text: "Automatización de inscripciones a eventos y recordatorios para los miembros de la rama.",
      },
    ],
    kind: "capitulo",
    status: "activo",
    stats: [
      { value: String(BRANCH.societyMembers.cs), label: "Miembros IEEE" },
      { value: "3", label: "Proyectos abiertos" },
    ],
  },
  {
    slug: "cis",
    name: "CIS",
    fullName: "Computational Intelligence Society",
    logo: ci,
    accent: "#0070b0",
    accentDark: "#5ab0e6",
    accent2: "#00a3e0",
    art: "neural",
    tagline: "Enseñarle a una máquina a decidir. Y entender por qué decidió eso.",
    description:
      "CIS es el capítulo de inteligencia artificial y aprendizaje automático. Redes neuronales, visión por computador, algoritmos evolutivos, procesamiento de lenguaje. Nos interesa tanto construir modelos como preguntarnos qué están haciendo por dentro y a quién afectan cuando se equivocan.",
    focus: [
      "Machine learning",
      "Visión por computador",
      "Redes neuronales",
      "Procesamiento de lenguaje",
      "IA responsable",
    ],
    activities: [
      {
        icon: "book",
        title: "Club de papers",
        text: "Cada quincena alguien presenta un artículo reciente y lo discutimos entre todos.",
      },
      {
        icon: "wrench",
        title: "Talleres prácticos",
        text: "De cero a un modelo entrenado: PyTorch, datasets propios y evaluación honesta de resultados.",
      },
      {
        icon: "trophy",
        title: "Competencias Kaggle",
        text: "Equipos de la rama compitiendo en retos abiertos de ciencia de datos.",
      },
    ],
    projects: [
      {
        tag: "En curso",
        title: "Visión para clasificación de residuos",
        text: "Modelo que identifica el tipo de residuo por cámara, pensado para los puntos ecológicos del campus.",
      },
      {
        tag: "Exploración",
        title: "Predicción de deserción",
        text: "Análisis de factores asociados a la deserción, con foco en el uso responsable de los datos.",
      },
    ],
    kind: "capitulo",
    status: "activo",
    stats: [
      { value: String(BRANCH.societyMembers.cis), label: "Miembros IEEE" },
      { value: "2", label: "Proyectos abiertos" },
    ],
  },
  {
    slug: "aes",
    name: "AESS",
    fullName: "Aerospace & Electronic Systems Society",
    logo: aes,
    accent: "#106090",
    accentDark: "#6ba9d6",
    accent2: "#75787b",
    art: "orbit",
    tagline: "Cohetes, drones y satélites. Sí, se puede desde Cali.",
    description:
      "AESS es aeroespacial y sistemas electrónicos. Cohetería experimental, drones, navegación, radar, sistemas embebidos que tienen que funcionar sí o sí. Es el capítulo donde lo que construyes despega, literalmente, y donde un error de cálculo se ve a simple vista.",
    focus: [
      "Cohetería experimental",
      "Drones y UAV",
      "Sistemas embebidos",
      "Navegación y GPS",
      "Telemetría",
    ],
    activities: [
      {
        icon: "rocket",
        title: "Cohetería experimental",
        text: "Diseño, construcción y lanzamiento de cohetes con recuperación por paracaídas y telemetría a bordo.",
      },
      {
        icon: "wrench",
        title: "Construcción de drones",
        text: "Desde el armado del frame hasta la sintonización del controlador de vuelo.",
      },
      {
        icon: "users",
        title: "Simulación de vuelo",
        text: "Modelamos trayectorias y estabilidad antes de gastar un solo tornillo.",
      },
    ],
    projects: [
      {
        tag: "En curso",
        title: "CanSat ICESI",
        text: "Satélite del tamaño de una lata: sensores, telemetría y descenso controlado.",
      },
      {
        tag: "En curso",
        title: "Dron de mapeo",
        text: "UAV con cámara para levantamiento fotogramétrico de terrenos.",
      },
    ],
    kind: "capitulo",
    status: "en-apertura",
    stats: [
      { value: String(BRANCH.societyMembers.aes), label: "Miembros IEEE" },
      { value: "2", label: "Proyectos abiertos" },
    ],
  },
];

/** Busca un capítulo por su slug. Devuelve undefined si no existe. */
export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}
