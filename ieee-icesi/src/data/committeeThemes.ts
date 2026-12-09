// src/data/committeeThemes.ts
// Cada comité del Grupo General tiene su página (/comites/<slug>) con la
// estética de su sesión de fotos 2026 (inspirada en videojuegos de mundo
// abierto): color de luz, tipografía y póster de portada.
// Las piezas "Inspirado en" son las que la rama publicó en Instagram; se
// muestran con fines educativos y con el crédito a la marca original.
import junta from "../assets/committees/junta-directiva.jpg";
import comunidad from "../assets/committees/comunidad-alianzas.jpg";
import innovacion from "../assets/committees/innovacion-desarrollo.jpg";
import marketing from "../assets/committees/marketing-identidad.jpg";
import juntaCollage from "../assets/committees/junta-directiva-collage.jpg";
import comunidadCollage from "../assets/committees/comunidad-alianzas-collage.jpg";
import marketingCollage from "../assets/committees/marketing-identidad-collage.jpg";
import innovacionCollage from "../assets/committees/innovacion-desarrollo-collage.jpg";

export interface CommitteeTheme {
  slug: string;
  /** Nombre corto para el título grande */
  title: string;
  tagline: string;
  description: string;
  cover: ImageMetadata;
  /** "bold" = letras gruesas con contorno; "script" = manuscrita neón; "gothic" = letra gótica */
  type: "bold" | "script" | "gothic" | "stamp";
  /** Texto sobre el título (por defecto "Grupo General · Comité") */
  kicker?: string;
  /** Integrantes fijos (para la junta, que no es un comité de team.ts) */
  members?: { slug: string; role: string }[];
  bg: string; // fondo oscuro principal
  bg2: string; // segundo tono del degradado
  accent: string; // color de la luz
  ink: string; // color del contorno / sombra del título
  /** Juego en el que se inspiró la sesión de fotos */
  inspiredBy?: string;
  /** Collage "Inspirado en" publicado en Instagram */
  collage?: ImageMetadata;
}

/** Aviso de marca: la rama no está afiliada a Rockstar Games. */
export const TRADEMARK_NOTE =
  "Grand Theft Auto y sus logotipos son marcas de Take-Two Interactive / Rockstar Games. Sesión de fotos con fines educativos y sin ánimo de lucro, sin afiliación ni patrocinio.";

export const committeeThemes: Record<string, CommitteeTheme> = {
  "junta-directiva": {
    slug: "junta-directiva",
    title: "Junta Directiva",
    kicker: "Grupo General · Junta",
    tagline: "Quienes mueven el Grupo General.",
    description:
      "Coordina el Grupo General: conecta a los comités, acompaña a los voluntarios y se asegura de que cada proyecto tenga quién lo saque adelante.",
    cover: junta,
    type: "stamp",
    bg: "#120203",
    bg2: "#4a0a0e",
    accent: "#e0323c",
    ink: "#000000",
    inspiredBy: "Grand Theft Auto: Liberty City Stories",
    collage: juntaCollage,
    members: [
      { slug: "juan-diego-balanta-molina", role: "Presidente" },
      { slug: "valeria-valencia", role: "Líder de Comunidad y Alianzas" },
      { slug: "luis-felipe-cadena-cortes", role: "Líder de Marketing e Identidad" },
      { slug: "faiber-stiven-piedrahita", role: "Event Owner" },
    ],
  },
  "comunidad-alianzas": {
    slug: "comunidad-alianzas",
    title: "Comunidad y Alianzas",
    tagline: "El comité que abre puertas.",
    description:
      "Cuida las relaciones de la rama: con otras ramas y universidades, con aliados y con la comunidad. Aquí se tejen las alianzas que hacen posibles los proyectos.",
    cover: comunidad,
    type: "gothic",
    bg: "#04170d",
    bg2: "#0a3a22",
    accent: "#35e07f",
    ink: "#000000",
    inspiredBy: "Grand Theft Auto: San Andreas",
    collage: comunidadCollage,
  },
  "innovacion-desarrollo": {
    slug: "innovacion-desarrollo",
    title: "Innovación y Desarrollo",
    tagline: "Donde las ideas se vuelven proyectos.",
    description:
      "Propone, diseña y saca adelante los proyectos de la rama: ideas que se convierten en prototipos, retos y soluciones.",
    cover: innovacion,
    type: "bold",
    bg: "#030b1f",
    bg2: "#0b2a63",
    accent: "#3ea2ff",
    ink: "#000000",
    inspiredBy: "Grand Theft Auto V",
    collage: innovacionCollage,
  },
  "marketing-identidad": {
    slug: "marketing-identidad",
    title: "Marketing e Identidad",
    tagline: "La cara y la voz de la rama.",
    description:
      "Cuida la imagen de IEEE Icesi: redes sociales, piezas gráficas, fotografía y la identidad visual con la que nos reconocen.",
    cover: marketing,
    type: "script",
    bg: "#16031a",
    bg2: "#4a0b47",
    accent: "#ff3d9e",
    ink: "#c4126f",
    inspiredBy: "Grand Theft Auto: Vice City",
    collage: marketingCollage,
  },
};

/** Póster de la junta del Grupo General (sesión 2026). */
export const juntaPoster = junta;
export const juntaShoot = {
  inspiredBy: "Grand Theft Auto: Liberty City Stories",
  collage: juntaCollage,
};
