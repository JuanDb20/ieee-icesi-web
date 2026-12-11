/**
 * ============================================================
 * FORMULARIOS DE IEEE ICESI — backend en Google Apps Script
 * ============================================================
 * Reemplaza a Google Forms / Tally. Vive en la hoja "IEEE Icesi — Convocatorias"
 * (carpeta "IEEE Icesi — Formularios" del Drive de juandiegonacional11@gmail.com)
 * y guarda todo ahí:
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
 * PERMISOS MÍNIMOS (definidos en appsscript.json):
 *   • spreadsheets.currentonly → solo ESTA hoja, ninguna otra de tu Drive
 *   • drive.file               → solo los archivos y carpetas que este script crea
 *                                 (la carpeta de hojas de vida); no ve el resto de tu Drive
 *   • script.send_mail         → enviar los correos de confirmación
 *   • script.container.ui      → el menú "IEEE Icesi" dentro de la hoja
 */

// ── Estructura de la hoja ─────────────────────────────────────
const TABS = {
  inscripcion: {
    name: "Inscripciones",
    headers: [
      "Fecha", "Nombre", "Correo", "Celular", "Carrera", "Semestre", "Miembro IEEE",
      "Capítulos de interés", "Comités de interés", "¿Por qué quiere entrar?",
      "¿Cómo nos conoció?", "Autorizó tratamiento de datos",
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
      "Miembro IEEE", "Cargo (1.ª opción)", "Cargo (2.ª opción)", "Experiencia",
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
  ["postulaciones_junta", "cerrada", "Escribe: abierta o cerrada."],
  ["postulaciones_junta_cierre", "", "Opcional. Fecha en que se cierran solas (ej. 2027-01-20)."],
  ["cargos_junta", "Presidencia, Vicepresidencia, Secretaría, Tesorería, Webmaster, Líder de Comunidad y Alianzas, Líder de Innovación y Desarrollo, Líder de Marketing e Identidad", "Cargos abiertos, separados por coma. Es lo que aparece en la lista de la web."],
  ["correos_aviso", "juanbalanta@ieee.org", "Quién recibe un correo por cada postulación (separados por coma)."],
  ["url_unete", "https://ieeeicesi.com/join-us/#inscripcion", "Enlace que va en el correo a los interesados."],
];

const MAX_CV_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_TEXT = 3000;
const TZ = "America/Bogota";
/** Las respuestas a los correos automáticos llegan a la cuenta IEEE de la rama. */
const REPLY_TO = "juanbalanta@ieee.org";

// ── Instalación (ejecutar UNA vez desde el editor) ────────────
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();

  let cfg = ss.getSheetByName(CONFIG_TAB);
  if (!cfg) {
    cfg = ss.insertSheet(CONFIG_TAB, 0);
    cfg.getRange(1, 1, DEFAULT_CONFIG.length, 3).setValues(DEFAULT_CONFIG);
    cfg.getRange(1, 1, 1, 3).setFontWeight("bold");
    cfg.setColumnWidth(1, 240);
    cfg.setColumnWidth(2, 380);
    cfg.setColumnWidth(3, 520);
    cfg.setFrozenRows(1);
  }
  Object.keys(TABS).forEach((k) => ensureTab_(ss, TABS[k]));
  const def = ss.getSheetByName("Hoja 1") || ss.getSheetByName("Sheet1");
  if (def && def.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(def);

  if (!props.getProperty("CV_FOLDER_ID")) {
    // DriveApp exige acceso a TODO el Drive; por eso se usa la API de Drive
    // (servicio avanzado "Drive"), que funciona con el permiso reducido drive.file.
    // La carpeta queda en "Mi unidad"; después puedes moverla a "IEEE Icesi — Formularios".
    const folder = Drive.Files.create({
      name: "Postulaciones Junta — Hojas de vida",
      mimeType: "application/vnd.google-apps.folder",
    });
    props.setProperty("CV_FOLDER_ID", folder.id);
  }
  SpreadsheetApp.getUi().alert(
    "Listo. Se creó la carpeta 'Postulaciones Junta — Hojas de vida' en Mi unidad (puedes moverla a 'IEEE Icesi — Formularios').\n\nAhora: Implementar → Nueva implementación → Aplicación web."
  );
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
  return SpreadsheetApp.getActiveSpreadsheet();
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
    },
    junta: {
      abierta: isOpen_(c.postulaciones_junta, c.postulaciones_junta_cierre),
      cierre: fmtDate_(c.postulaciones_junta_cierre),
      cargos: String(c.cargos_junta || "").split(",").map((s) => s.trim()).filter(Boolean),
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
        `Hola ${esc_(first_(nombre))},<br><br>Quedaste en la lista. Apenas abramos la convocatoria para entrar a IEEE Icesi te escribimos a este correo.<br><br>— Rama Estudiantil IEEE Icesi`);
      return json_({ ok: true });
    }

    if (tipo === "inscripcion") {
      sh.appendRow([
        now, nombre, correo, txt_(d.celular, 30), clean_(d.carrera, 120), clean_(d.semestre, 10),
        clean_(d.miembroIeee, 40), list_(d.capitulos), list_(d.comites), clean_(d.motivacion, MAX_TEXT),
        clean_(d.origen, 200), auth,
      ]);
      mail_(correo, "Recibimos tu inscripción · IEEE Icesi",
        `Hola ${esc_(first_(nombre))},<br><br>¡Gracias por inscribirte a IEEE Icesi! El equipo revisará tu inscripción y te escribirá con los siguientes pasos y la bienvenida.<br><br>— Rama Estudiantil IEEE Icesi`);
      return json_({ ok: true });
    }

    // postulación a la junta
    const cargo1 = clean_(d.cargo1, 120);
    if (st.junta.cargos.length && st.junta.cargos.indexOf(cargo1) === -1) return json_({ ok: false, error: "cargo" });
    let cvUrl = "";
    if (d.cv && d.cv.base64) {
      const bytes = Utilities.base64Decode(String(d.cv.base64));
      if (bytes.length > MAX_CV_BYTES) return json_({ ok: false, error: "archivo" });
      if (String(d.cv.tipo) !== "application/pdf") return json_({ ok: false, error: "archivo" });
      const folderId = PropertiesService.getScriptProperties().getProperty("CV_FOLDER_ID");
      const name = `${now.slice(0, 10)} — ${nombre} — ${cargo1}.pdf`.replace(/[\\/:*?"<>|]/g, "-");
      const file = Drive.Files.create(
        { name: name, parents: [folderId], mimeType: "application/pdf" },
        Utilities.newBlob(bytes, "application/pdf", name),
        { fields: "id" }
      );
      cvUrl = "https://drive.google.com/file/d/" + file.id + "/view";
    }
    sh.appendRow([
      now, nombre, correo, txt_(d.celular, 30), txt_(d.codigo, 20), clean_(d.carrera, 120),
      clean_(d.semestre, 10), clean_(d.miembroIeee, 40), cargo1, clean_(d.cargo2, 120),
      clean_(d.experiencia, MAX_TEXT), clean_(d.motivacion, MAX_TEXT), clean_(d.propuesta, MAX_TEXT),
      clean_(d.horas, 20), clean_(d.enlaces, 500), cvUrl, auth,
    ]);
    mail_(correo, "Recibimos tu postulación a la junta · IEEE Icesi",
      `Hola ${esc_(first_(nombre))},<br><br>Recibimos tu postulación al cargo de <b>${esc_(cargo1)}</b>. El equipo la revisará y te contactará para los siguientes pasos.<br><br>— Rama Estudiantil IEEE Icesi`);
    const avisos = String(config_().correos_aviso || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (avisos.length) {
      mail_(avisos.join(","), `Nueva postulación: ${nombre} → ${cargo1}`,
        `${esc_(nombre)} (${esc_(correo)}) se postuló a <b>${esc_(cargo1)}</b>.<br>Ver todas: ${book_().getUrl()}`);
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "servidor" });
  } finally {
    lock.releaseLock();
  }
}

// ── Menú en la hoja: avisar a interesados ─────────────────────
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("IEEE Icesi")
    .addItem("Avisar a los interesados que abrió la convocatoria", "avisarInteresados")
    .addToUi();
}

function avisarInteresados() {
  const ui = SpreadsheetApp.getUi();
  if (!status_().miembros.abierta) {
    ui.alert("Primero abre la convocatoria en la pestaña Config (convocatoria_miembros = abierta).");
    return;
  }
  const sh = book_().getSheetByName(TABS.interes.name);
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues() : [];
  const pending = rows.map((r, i) => ({ r, i })).filter((x) => x.r[2] && !x.r[6]);
  if (!pending.length) { ui.alert("No hay interesados pendientes por avisar."); return; }
  if (ui.alert(`Se enviará un correo a ${pending.length} personas. ¿Continuar?`, ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const link = String(config_().url_unete || "https://ieeeicesi.com/join-us/");
  const stamp = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd HH:mm");
  pending.forEach(({ r, i }) => {
    mail_(r[2], "¡Abrió la convocatoria de IEEE Icesi!",
      `Hola ${esc_(first_(r[1]))},<br><br>Nos pediste que te avisáramos: la convocatoria para entrar a IEEE Icesi ya está abierta.<br><br><a href="${link}">Inscríbete aquí</a><br><br>— Rama Estudiantil IEEE Icesi`);
    sh.getRange(i + 2, 7).setValue(stamp);
  });
  ui.alert(`Listo: se avisó a ${pending.length} personas.`);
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

function mail_(to, subject, html) {
  try {
    MailApp.sendEmail({ to: to, subject: subject, htmlBody: html, name: "IEEE Icesi", replyTo: REPLY_TO });
  } catch (err) {
    console.error("Correo no enviado a " + to + ": " + err);
  }
}
