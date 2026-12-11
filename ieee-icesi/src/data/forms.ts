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

export const COMMITTEE_OPTIONS = ["Comunidad y Alianzas", "Innovación y Desarrollo", "Marketing e Identidad", "Aún no sé"];

export const IEEE_MEMBER_OPTIONS = ["Sí, ya soy miembro IEEE", "No, pero quiero serlo", "No, por ahora solo voluntario"];

export const SOURCE_OPTIONS = ["Redes sociales", "Un amigo o compañero", "Un evento de la rama", "Un profesor", "La página web", "Otro"];

export const HOURS_OPTIONS = ["1 a 3 horas", "4 a 6 horas", "7 a 10 horas", "Más de 10 horas"];
