/**
 * ============================================================
 * FORMULARIOS DE IEEE ICESI — backend en Google Apps Script
 * ============================================================
 * Reemplaza a Google Forms / Tally. Es un proyecto propio de la cuenta
 * juanbalanta@ieee.org (los correos salen de ahí) y guarda todo en la hoja
 * "IEEE Icesi — Convocatorias" (compartida con esa cuenta como editora):
 *
 *   • Inscripciones         → personas que se inscriben cuando la convocatoria está abierta
 *   • Interesados           → personas que piden que les avisen cuando abra
 *   • Postulaciones Junta   → candidatos a cargos de la junta directiva
 *   • Config                → aquí se ABRE o CIERRA cada convocatoria (sin tocar la web)
 *
 * Las hojas de vida (PDF) de los postulantes quedan en una carpeta privada del
 * mismo Drive. Nada de esto es público: solo quien tenga acceso a la hoja lo ve.
 *
 * Instalación: ver apps-script/README.md
 *
 * PERMISOS (definidos en appsscript.json), todos en la cuenta IEEE:
 *   • spreadsheets      → escribir en la hoja de convocatorias
 *   • drive.file        → solo los archivos que este script crea (carpeta de hojas de vida)
 *   • script.send_mail  → enviar los correos de confirmación
 */

/** ID de la hoja "IEEE Icesi — Convocatorias". */
const SPREADSHEET_ID = "1OxmyoqruiFPAhqlaulyRhoA4TObMgHmT7NQcNEDa-vQ";

// ── Estructura de la hoja ─────────────────────────────────────
const TABS = {
  inscripcion: {
    name: "Inscripciones",
    headers: [
      "Fecha", "Nombre", "Correo", "Celular", "Carrera", "Semestre", "Miembro IEEE",
      "Capítulos de interés", "Comités de interés", "¿Por qué quiere entrar?",
      "¿Cómo nos conoció?", "Autorizó tratamiento de datos", "Avisarle cuando abran",
    ],
  },
  interes: {
    name: "Interesados",
    headers: ["Fecha", "Nombre", "Correo", "Carrera", "Intereses", "Autorizó tratamiento de datos", "Avisado el"],
  },
  postulacion: {
    name: "Postulaciones Junta",
    headers: [
      "Fecha", "Nombre", "Correo", "Celular", "Código estudiantil", "Carrera", "Semestre",
      "Miembro IEEE", "Unidad", "Cargo (1.ª opción)", "Cargo (2.ª opción)", "Experiencia",
      "Motivación", "Propuesta de trabajo", "Horas por semana", "Enlaces",
      "Hoja de vida", "Autorizó tratamiento de datos",
    ],
  },
};

const CONFIG_TAB = "Config";
const DEFAULT_CONFIG = [
  ["clave", "valor", "qué es"],
  ["convocatoria_miembros", "cerrada", "Escribe: abierta o cerrada. Abierta = la web muestra el formulario de inscripción; cerrada = muestra el de 'avísame'."],
  ["convocatoria_miembros_cierre", "", "Opcional. Fecha en que se cierra sola (ej. 2027-02-15)."],
  ["convocatoria_miembros_texto", "", "Opcional. Texto corto que ve la gente cuando está cerrada (ej. 'Vuelven en febrero 2027')."],
  ["inscripciones_general", "abierta", "Grupo General (comités). Escribe: abierta, cerrada o pronto. Solo cuenta si convocatoria_miembros está abierta."],
  ["inscripciones_cs", "abierta", "Computer Society: abierta, cerrada o pronto."],
  ["inscripciones_comsoc", "abierta", "Communications Society: abierta, cerrada o pronto."],
  ["inscripciones_cis", "cerrada", "Computational Intelligence Society: abierta, cerrada o pronto."],
  ["inscripciones_wie", "cerrada", "Women in Engineering: abierta, cerrada o pronto."],
  ["inscripciones_pes", "cerrada", "Power & Energy Society: abierta, cerrada o pronto."],
  ["inscripciones_aess", "cerrada", "Aerospace and Electronic Systems Society: abierta, cerrada o pronto."],
  ["postulaciones_junta", "cerrada", "Escribe: abierta o cerrada."],
  ["postulaciones_junta_cierre", "", "Opcional. Fecha en que se cierran solas (ej. 2027-01-20)."],
  ["cargos_rama", "Presidencia, Webmaster", "Cargos abiertos en la Rama (Grupo General), separados por coma. Vacío = no abre."],
  ["cargos_cs", "Presidencia", "Cargos abiertos en Computer Society. Vacío = no abre."],
  ["cargos_comsoc", "Presidencia", "Cargos abiertos en ComSoc. Vacío = no abre."],
  ["cargos_wie", "Presidencia, Vicepresidencia, Tesorería, Secretaría", "Cargos abiertos en WIE. Vacío = no abre."],
  ["cargos_cis", "Presidencia, Vicepresidencia, Tesorería, Secretaría", "Cargos abiertos en CIS. Vacío = no abre."],
  ["correos_aviso", "juanbalanta@ieee.org", "Quién recibe un correo por cada postulación (separados por coma)."],
  ["url_unete", "https://ieeeicesi.com/join-us/#inscripcion", "Enlace que va en el correo a los interesados."],
];

/** Unidades que pueden abrir cargos (clave en Config: cargos_<slug>). */
const UNITS = {
  rama: "Rama Estudiantil IEEE Icesi",
  cs: "Computer Society",
  comsoc: "Communications Society",
  wie: "Women in Engineering",
  cis: "Computational Intelligence Society",
};

/**
 * Unidades a las que alguien se puede inscribir (clave en Config: inscripciones_<slug>).
 * El nombre debe coincidir con el que muestra la web (CHAPTER_OPTIONS en src/data/forms.ts).
 * Valor vacío o sin fila = abierta.
 */
const MEMBER_UNITS = {
  general: "Grupo General",
  cs: "Computer Society (CS)",
  comsoc: "Communications Society (ComSoc)",
  cis: "Computational Intelligence Society (CIS)",
  wie: "Women in Engineering (WIE)",
  pes: "Power & Energy Society (PES)",
  aess: "Aerospace and Electronic Systems Society (AESS)",
};

/** "abierta" | "cerrada" | "pronto" (vacío = abierta). */
function unitState_(v) {
  const x = String(v || "").trim().toLowerCase();
  if (!x || x === "abierta") return "abierta";
  return x === "pronto" ? "pronto" : "cerrada";
}

/** Firma de los correos a postulantes e inscritos (imagen alojada en ieeeicesi.com). */
const FIRMA_HTML =
  '<br><br><img src="https://ieeeicesi.com/email/firma-jdbm.png" width="300" ' +
  'alt="Juan Diego Balanta Molina — Elected Chair, IEEE ICESI 2026" ' +
  'style="display:block;border:0;width:300px;max-width:100%;height:auto">';

const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_TEXT = 3000;
const TZ = "America/Bogota";

// ── Instalación (ejecutar UNA vez desde el editor: elegir "setup" → Ejecutar) ──
function setup() {
  const ss = book_();
  const props = PropertiesService.getScriptProperties();
  let cfg = ss.getSheetByName(CONFIG_TAB);
  if (!cfg) {
    cfg = ss.insertSheet(CONFIG_TAB, 0);
    cfg.getRange(1, 1, DEFAULT_CONFIG.length, 3).setValues(DEFAULT_CONFIG);
    cfg.getRange(1, 1, 1, 3).setFontWeight("bold");
    cfg.setFrozenRows(1);
  }
  Object.keys(TABS).forEach((k) => ensureTab_(ss, TABS[k]));
  if (!props.getProperty("CV_FOLDER_ID")) {
    // Queda en "Mi unidad" de la cuenta IEEE. Usa la API de Drive porque DriveApp
    // exigiría acceso a todo el Drive; así el script solo ve lo que él crea.
    const folder = Drive.Files.create({
      name: "Postulaciones Junta — Hojas de vida",
      mimeType: "application/vnd.google-apps.folder",
    });
    props.setProperty("CV_FOLDER_ID", folder.id);
  }
  console.log("Listo. Carpeta de hojas de vida: https://drive.google.com/drive/folders/" + props.getProperty("CV_FOLDER_ID"));
}

function ensureTab_(ss, tab) {
  let sh = ss.getSheetByName(tab.name);
  if (!sh) sh = ss.insertSheet(tab.name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, tab.headers.length).setValues([tab.headers]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function book_() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

// ── Configuración (pestaña Config) ────────────────────────────
function config_() {
  const sh = book_().getSheetByName(CONFIG_TAB);
  const out = {};
  if (!sh) return out;
  sh.getDataRange().getValues().slice(1).forEach((r) => {
    if (r[0]) out[String(r[0]).trim()] = r[1];
  });
  return out;
}

function isOpen_(value, closeDate) {
  if (String(value || "").trim().toLowerCase() !== "abierta") return false;
  if (!closeDate) return true;
  const end = closeDate instanceof Date ? closeDate : new Date(String(closeDate) + "T23:59:59-05:00");
  if (isNaN(end.getTime())) return true;
  if (closeDate instanceof Date) end.setHours(23, 59, 59);
  return new Date() <= end;
}

function fmtDate_(d) {
  if (!d) return "";
  const date = d instanceof Date ? d : new Date(String(d) + "T12:00:00-05:00");
  return isNaN(date.getTime()) ? String(d) : Utilities.formatDate(date, TZ, "yyyy-MM-dd");
}

function status_() {
  const c = config_();
  return {
    miembros: {
      abierta: isOpen_(c.convocatoria_miembros, c.convocatoria_miembros_cierre),
      cierre: fmtDate_(c.convocatoria_miembros_cierre),
      texto: String(c.convocatoria_miembros_texto || ""),
      unidades: Object.keys(MEMBER_UNITS).map((slug) => ({ slug: slug, estado: unitState_(c["inscripciones_" + slug]) })),
    },
    junta: {
      abierta: isOpen_(c.postulaciones_junta, c.postulaciones_junta_cierre),
      cierre: fmtDate_(c.postulaciones_junta_cierre),
      unidades: Object.keys(UNITS)
        .map((slug) => ({ slug: slug, cargos: String(c["cargos_" + slug] || "").split(",").map((s) => s.trim()).filter(Boolean) }))
        .filter((u) => u.cargos.length),
    },
  };
}

// ── API web ───────────────────────────────────────────────────
function doGet() {
  return json_({ ok: true, estado: status_() });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return json_({ ok: false, error: "ocupado" });
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.empresa) return json_({ ok: true }); // trampa para bots (campo oculto)

    const tipo = String(d.tipo || "");
    if (!TABS[tipo]) return json_({ ok: false, error: "tipo" });

    const nombre = clean_(d.nombre, 120);
    const correo = clean_(d.correo, 120).toLowerCase();
    if (!nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return json_({ ok: false, error: "datos" });
    if (d.autoriza !== true) return json_({ ok: false, error: "autorizacion" });

    const st = status_();
    if (tipo === "inscripcion" && !st.miembros.abierta) return json_({ ok: false, error: "cerrada" });
    if (tipo === "postulacion" && !st.junta.abierta) return json_({ ok: false, error: "cerrada" });

    const sh = ensureTab_(book_(), TABS[tipo]);
    const now = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd HH:mm");
    const auth = "Sí — " + now;

    if (tipo === "interes") {
      const emails = sh.getLastRow() > 1 ? sh.getRange(2, 3, sh.getLastRow() - 1, 1).getValues().flat() : [];
      if (emails.indexOf(correo) === -1) {
        sh.appendRow([now, nombre, correo, clean_(d.carrera, 120), list_(d.intereses), auth, ""]);
      }
      mail_(correo, "Te avisaremos cuando abra la convocatoria · IEEE Icesi",
        `Hola ${esc_(first_(nombre))},<br><br>Quedaste en la lista. Apenas abramos la convocatoria para entrar a IEEE Icesi te escribimos a este correo.`);
      return json_({ ok: true });
    }

    if (tipo === "inscripcion") {
      // Solo se aceptan unidades con inscripciones abiertas; las cerradas van a "avisarle".
      const cerradas = st.miembros.unidades.filter((u) => u.estado !== "abierta").map((u) => MEMBER_UNITS[u.slug]);
      const pick = (v) => (Array.isArray(v) ? v : v ? [v] : []).map(String);
      if (pick(d.capitulos).some((x) => cerradas.indexOf(x) !== -1)) return json_({ ok: false, error: "capitulo" });
      if (pick(d.comites).length && cerradas.indexOf(MEMBER_UNITS.general) !== -1) return json_({ ok: false, error: "capitulo" });
      const avisar = pick(d.avisar).filter((x) => cerradas.indexOf(x) !== -1);
      if (sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].length < TABS.inscripcion.headers.length) {
        sh.getRange(1, 1, 1, TABS.inscripcion.headers.length).setValues([TABS.inscripcion.headers]).setFontWeight("bold");
      }
      sh.appendRow([
        now, nombre, correo, txt_(d.celular, 30), clean_(d.carrera, 120), clean_(d.semestre, 10),
        clean_(d.miembroIeee, 40), list_(d.capitulos), list_(d.comites), clean_(d.motivacion, MAX_TEXT),
        clean_(d.origen, 200), auth, avisar.join(", "),
      ]);
      mail_(correo, "Recibimos tu inscripción · IEEE Icesi",
        `Hola ${esc_(first_(nombre))},<br><br>¡Gracias por inscribirte a IEEE Icesi! El equipo revisará tu inscripción y te escribirá con los siguientes pasos y la bienvenida.`);
      return json_({ ok: true });
    }

    // postulación a la junta
    const unidad = st.junta.unidades.filter((u) => u.slug === String(d.unidad))[0];
    const cargo1 = clean_(d.cargo1, 120);
    const cargo2 = clean_(d.cargo2, 120);
    if (!unidad || unidad.cargos.indexOf(cargo1) === -1) return json_({ ok: false, error: "cargo" });
    if (cargo2 && (cargo2 === cargo1 || unidad.cargos.indexOf(cargo2) === -1)) return json_({ ok: false, error: "cargo" });
    const unidadNombre = UNITS[unidad.slug];
    let cvUrl = "";
    if (d.cv && d.cv.base64) {
      const bytes = Utilities.base64Decode(String(d.cv.base64));
      if (bytes.length > MAX_CV_BYTES) return json_({ ok: false, error: "archivo" });
      if (String(d.cv.tipo) !== "application/pdf") return json_({ ok: false, error: "archivo" });
      const folderId = PropertiesService.getScriptProperties().getProperty("CV_FOLDER_ID");
      const name = `${now.slice(0, 10)} — ${unidad.slug.toUpperCase()} — ${nombre} — ${cargo1}.pdf`.replace(/[\\/:*?"<>|]/g, "-");
      const file = Drive.Files.create(
        { name: name, parents: [folderId], mimeType: "application/pdf" },
        Utilities.newBlob(bytes, "application/pdf", name),
        { fields: "id" }
      );
      cvUrl = "https://drive.google.com/file/d/" + file.id + "/view";
    }
    sh.appendRow([
      now, nombre, correo, txt_(d.celular, 30), txt_(d.codigo, 20), clean_(d.carrera, 120),
      clean_(d.semestre, 10), clean_(d.miembroIeee, 40), unidadNombre, cargo1, cargo2,
      clean_(d.experiencia, MAX_TEXT), clean_(d.motivacion, MAX_TEXT), clean_(d.propuesta, MAX_TEXT),
      clean_(d.horas, 20), clean_(d.enlaces, 500), cvUrl, auth,
    ]);
    mail_(correo, "Recibimos tu postulación a la junta · IEEE Icesi",
      `Hola ${esc_(first_(nombre))},<br><br>Recibimos tu postulación al cargo de <b>${esc_(cargo1)}</b> en <b>${esc_(unidadNombre)}</b>. El equipo la revisará y te contactará para los siguientes pasos.`);
    const avisos = String(config_().correos_aviso || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (avisos.length) {
      mail_(avisos.join(","), `Nueva postulación: ${nombre} → ${cargo1} (${unidadNombre})`,
        `${esc_(nombre)} (${esc_(correo)}) se postuló a <b>${esc_(cargo1)}</b> en <b>${esc_(unidadNombre)}</b>.<br>Ver todas: ${book_().getUrl()}`, false);
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "servidor" });
  } finally {
    lock.releaseLock();
  }
}

// ── Avisar a interesados (ejecutar desde el editor: elegir "avisarInteresados" → Ejecutar) ──
function avisarInteresados() {
  if (!status_().miembros.abierta) {
    console.log("Primero abre la convocatoria en la pestaña Config (convocatoria_miembros = abierta).");
    return;
  }
  const sh = book_().getSheetByName(TABS.interes.name);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues() : [];
  const pending = rows.map((r, i) => ({ r, i })).filter((x) => x.r[2] && !x.r[6]);
  const link = String(config_().url_unete || "https://ieeeicesi.com/join-us/");
  const stamp = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd HH:mm");
  pending.forEach(({ r, i }) => {
    mail_(r[2], "¡Abrió la convocatoria de IEEE Icesi!",
      `Hola ${esc_(first_(r[1]))},<br><br>Nos pediste que te avisáramos: la convocatoria para entrar a IEEE Icesi ya está abierta.<br><br><a href="${link}">Inscríbete aquí</a>`);
    sh.getRange(i + 2, 7).setValue(stamp);
  });
  console.log(`Listo: se avisó a ${pending.length} personas.`);
}

// ── Utilidades ────────────────────────────────────────────────
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Limpia texto y evita que Sheets lo interprete como fórmula. */
function clean_(v, max) {
  let s = String(v == null ? "" : v).replace(/\s+\n/g, "\n").trim().slice(0, max || 500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

/** Para celulares y códigos: que Sheets no los convierta en número (y pierda ceros o el +). */
function txt_(v, max) {
  const s = clean_(v, max);
  return s && !s.startsWith("'") ? "'" + s : s;
}

function list_(v) {
  return Array.isArray(v) ? v.map((x) => clean_(x, 80)).join(", ") : clean_(v, 400);
}

function first_(name) {
  return String(name).split(" ")[0];
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function mail_(to, subject, html, conFirma) {
  try {
    const body = conFirma === false ? html : html + FIRMA_HTML;
    MailApp.sendEmail({ to: to, subject: subject, htmlBody: body, name: "IEEE Icesi" });
  } catch (err) {
    console.error("Correo no enviado a " + to + ": " + err);
  }
}
