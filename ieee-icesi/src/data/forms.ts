import logoRama from "../assets/brand/logoColor.svg";
import logoRamaDark from "../assets/brand/logoWhite.svg";
import csColor from "../assets/brand/icesi/cs-color.png";
import csMark from "../assets/brand/icesi/cs-mark-color.png";
import csMarkW from "../assets/brand/icesi/cs-mark-blanco.png";
import csWhite from "../assets/brand/icesi/cs-blanco.png";
import comsocColor from "../assets/brand/icesi/comsoc-color.png";
import comsocMark from "../assets/brand/icesi/comsoc-mark-color.png";
import comsocMarkW from "../assets/brand/icesi/comsoc-mark-blanco.png";
import comsocWhite from "../assets/brand/icesi/comsoc-blanco.png";
import wieColor from "../assets/brand/icesi/wie-color.png";
import wieMark from "../assets/brand/icesi/wie-mark-color.png";
import wieMarkW from "../assets/brand/icesi/wie-mark-blanco.png";
import wieWhite from "../assets/brand/icesi/wie-blanco.png";
import cisColor from "../assets/brand/icesi/cis-color.png";
import cisMark from "../assets/brand/icesi/cis-mark-color.png";
import cisMarkW from "../assets/brand/icesi/cis-mark-blanco.png";
import cisWhite from "../assets/brand/icesi/cis-blanco.png";
import pesMark from "../assets/brand/icesi/pes-mark-color.png";
import pesMarkW from "../assets/brand/icesi/pes-mark-blanco.png";
import aesMark from "../assets/brand/icesi/aes-mark-color.png";
import aesMarkW from "../assets/brand/icesi/aes-mark-blanco.png";

// ============================================
// FORMULARIOS — IEEE ICESI
// Los envíos se guardan en la hoja "IEEE Icesi — Convocatorias" (Google Drive
// de la rama), a través de Google Apps Script.
// Instalación y uso: apps-script/README.md
//
// Abrir o cerrar convocatorias NO se hace aquí: se hace en la pestaña
// "Config" de esa hoja y la web lo lee al cargar la página.
// ============================================

/** URL de la aplicación web de Apps Script (termina en /exec). Vacía = formularios desactivados. */
export const FORMS_ENDPOINT = "https://script.google.com/macros/s/AKfycbw8uz8qR0ggbkOAdOOjDqkKI11X_xLpbZI2mEqBg8k5iMPJY_uT9CcGUhphqkTg5GxBpg/exec";

/** Opciones que ve la gente en los formularios. */
export const CHAPTER_OPTIONS = [
  "Computer Society (CS)",
  "Communications Society (ComSoc)",
  "Computational Intelligence Society (CIS)",
  "Women in Engineering (WIE)",
  "Power & Energy Society (PES)",
  "Aerospace and Electronic Systems Society (AESS)",
  "Aún no sé",
];

// ── Inscripciones por unidad ──────────────────────────────────
// Cada unidad abre o cierra sus inscripciones en la hoja (pestaña Config:
// inscripciones_general, inscripciones_cs, …) con abierta, cerrada o pronto.
// `option` debe coincidir con CHAPTER_OPTIONS y con MEMBER_UNITS de apps-script/Code.gs.

export interface MemberUnit {
  slug: "general" | "cs" | "comsoc" | "cis" | "wie" | "pes" | "aess";
  short: string;
  note: string;
  option: string;
  mark: ImageMetadata;
  markDark: ImageMetadata;
}

export const MEMBER_UNITS: MemberUnit[] = [
  { slug: "general", short: "Grupo General", note: "Comités de la rama", option: "Grupo General", mark: logoRama, markDark: logoRamaDark },
  { slug: "cs", short: "Computer Society", note: "Capítulo", option: "Computer Society (CS)", mark: csMark, markDark: csMarkW },
  { slug: "comsoc", short: "ComSoc", note: "Capítulo", option: "Communications Society (ComSoc)", mark: comsocMark, markDark: comsocMarkW },
  { slug: "cis", short: "CIS", note: "Capítulo", option: "Computational Intelligence Society (CIS)", mark: cisMark, markDark: cisMarkW },
  { slug: "wie", short: "WIE", note: "Grupo de afinidad", option: "Women in Engineering (WIE)", mark: wieMark, markDark: wieMarkW },
  { slug: "pes", short: "PES", note: "Capítulo en apertura", option: "Power & Energy Society (PES)", mark: pesMark, markDark: pesMarkW },
  { slug: "aess", short: "AESS", note: "Capítulo en apertura", option: "Aerospace and Electronic Systems Society (AESS)", mark: aesMark, markDark: aesMarkW },
];

export const COMMITTEE_OPTIONS = ["Comunidad y Alianzas", "Innovación y Desarrollo", "Marketing e Identidad", "Aún no sé"];

export const IEEE_MEMBER_OPTIONS = ["Sí, ya soy miembro IEEE", "No, pero quiero serlo", "No, por ahora solo voluntario"];

export const SOURCE_OPTIONS = ["Redes sociales", "Un amigo o compañero", "Un evento de la rama", "Un profesor", "La página web", "Otro"];

export const HOURS_OPTIONS = ["1 a 3 horas", "4 a 6 horas", "7 a 10 horas", "Más de 10 horas"];

// ── Postulaciones a la junta: unidades ──────────────────────────
// Qué cargos abre cada unidad se define en la hoja (pestaña Config:
// cargos_rama, cargos_cs, cargos_comsoc, cargos_wie, cargos_cis). Si una
// unidad no tiene cargos ahí, no aparece en el formulario.

export interface BoardUnit {
  slug: "rama" | "cs" | "comsoc" | "wie" | "cis";
  name: string;
  note: string;
  color: string; // modo claro
  colorDark: string; // modo oscuro
  ink: string; // texto sobre el color (botones)
  logo: ImageMetadata;
  logoDark: ImageMetadata;
  mark: ImageMetadata; // versión compacta para las tarjetas
  markDark: ImageMetadata;
}

export const BOARD_UNITS: BoardUnit[] = [
  { slug: "rama", name: "Rama Estudiantil IEEE Icesi", note: "Grupo General · junta de la rama", color: "#00629b", colorDark: "#4fa3d9", ink: "#ffffff", logo: logoRama, logoDark: logoRamaDark, mark: logoRama, markDark: logoRamaDark },
  { slug: "cs", name: "Computer Society", note: "Capítulo CS", color: "#e08600", colorDark: "#fbab3c", ink: "#1a1a1a", logo: csColor, logoDark: csWhite, mark: csMark, markDark: csMarkW },
  { slug: "comsoc", name: "Communications Society", note: "Capítulo ComSoc", color: "#00466a", colorDark: "#4fb3d9", ink: "#ffffff", logo: comsocColor, logoDark: comsocWhite, mark: comsocMark, markDark: comsocMarkW },
  { slug: "wie", name: "Women in Engineering", note: "Grupo de afinidad WIE", color: "#b0357f", colorDark: "#f08cc8", ink: "#ffffff", logo: wieColor, logoDark: wieWhite, mark: wieMark, markDark: wieMarkW },
  { slug: "cis", name: "Computational Intelligence Society", note: "Capítulo CIS", color: "#1590d4", colorDark: "#6cc3f0", ink: "#ffffff", logo: cisColor, logoDark: cisWhite, mark: cisMark, markDark: cisMarkW },
];
