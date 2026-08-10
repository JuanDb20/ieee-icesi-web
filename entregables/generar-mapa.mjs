// ============================================
// GENERADOR DEL MAPA DEL SITIO (imagen)
// Produce mapa-del-sitio.svg + mapa-del-sitio.png en esta misma carpeta.
//
// USO:  node entregables/generar-mapa.mjs
//   (desde la raíz del proyecto, con las dependencias ya instaladas:
//    usa `sharp`, que viene incluido con Astro)
//
// ⚠️ Los capítulos y eventos de abajo están copiados a mano de
//    src/data/chapters.ts y src/data/events.ts. Si añades o quitas uno,
//    actualiza también las listas `events` y `chapters` de este archivo
//    y los contadores del encabezado (páginas, capítulos, eventos).
// ============================================
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..", "ieee-icesi");
const OUT = HERE;
const { default: sharp } = await import(
  pathToFileURL(path.join(ROOT, "node_modules/sharp/lib/index.js")).href
);

const C = {
  ieee: "#00629B",
  deep: "#043990",
  ink: "#212121",
  muted: "#5A6472",
  line: "#B7C2CF",
  soft: "#E8F1F7",
  teal: "#01847B",
  bg: "#FFFFFF",
  band: "#F7F9FC",
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

const F = "Segoe UI, Arial, Helvetica, sans-serif";
const M = "Consolas, Menlo, monospace";

const W = 1860;
const H = 1225;
const P = [];
const push = (s) => P.push(s);

const text = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.mono ? M : F}" font-size="${o.size ?? 15}" font-weight="${o.weight ?? 400}" fill="${o.fill ?? C.ink}" text-anchor="${o.anchor ?? "middle"}" letter-spacing="${o.ls ?? 0}">${esc(s)}</text>`;

const box = (cx, y, w, h, o = {}) =>
  `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 11}" fill="${o.fill}" stroke="${o.stroke ?? "none"}" stroke-width="${o.sw ?? 2}"/>`;

const poly = (pts, o = {}) =>
  `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${o.stroke ?? C.line}" stroke-width="${o.sw ?? 2}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ═══ FONDO ═══
push(`<rect width="${W}" height="${H}" fill="${C.bg}"/>`);
push(`<rect x="0" y="0" width="${W}" height="10" fill="${C.ieee}"/>`);

// ═══ TÍTULO ═══
push(text(60, 68, "Mapa del sitio", { size: 38, weight: 700, anchor: "start" }));
push(text(60, 98, "Rama Estudiantil IEEE · Universidad Icesi", { size: 17, fill: C.muted, anchor: "start" }));
push(text(W - 60, 62, "ieeeicesi.com", { size: 22, weight: 700, fill: C.ieee, anchor: "end" }));
push(text(W - 60, 92, "39 páginas · 6 capítulos · 26 eventos", { size: 14, fill: C.muted, anchor: "end" }));

// ═══ NAVBAR PERSISTENTE ═══
const navY = 130;
push(`<rect x="60" y="${navY}" width="${W - 120}" height="62" rx="12" fill="${C.band}" stroke="${C.line}" stroke-width="1.5"/>`);
push(text(84, navY + 38, "IEEE ICESI", { size: 17, weight: 700, fill: C.ieee, anchor: "start" }));
let nx = 470;
for (const it of ["Inicio", "Comunidad", "Eventos", "Capítulos & Grupos", "Contacto"]) {
  push(text(nx, navY + 38, it, { size: 15, anchor: "start" }));
  nx += it.length * 8.6 + 46;
}
push(`<rect x="${W - 250}" y="${navY + 15}" width="132" height="32" rx="16" fill="${C.ieee}"/>`);
push(text(W - 184, navY + 36, "Únete ya", { size: 14, weight: 600, fill: "#FFFFFF" }));
push(text(60, navY + 84, "NAVEGACIÓN GLOBAL — barra fija en las 39 páginas: 5 destinos principales + llamado a la acción permanente", {
  size: 13, weight: 600, fill: C.muted, anchor: "start", ls: 0.4,
}));

// ═══ NIVEL 0 — HOME ═══
const homeY = 248, homeH = 100, homeW = 680, homeCx = W / 2;
push(box(homeCx, homeY, homeW, homeH, { fill: C.ieee, r: 13 }));
push(text(homeCx, homeY + 34, "/", { size: 21, weight: 700, fill: "#FFFFFF", mono: true }));
push(text(homeCx, homeY + 60, "Inicio", { size: 15, fill: "#CFE4F2" }));
push(text(homeCx, homeY + 84, "Hero · Quiénes somos · Próximos eventos · Membresía · Capítulos · Cifras · Comunidad · Galería", {
  size: 11.5, fill: "#AECFE6",
}));

// ═══ NIVEL 1 ═══
const colw = 340, gap = 22;
const startX = (W - (5 * colw + 4 * gap)) / 2;
const cen = [0, 1, 2, 3, 4].map((i) => startX + colw / 2 + i * (colw + gap));

const l1Y = 416, l1H = 92;
const rail1 = 382;

const lvl1 = [
  { cx: cen[0], url: "/community", label: "Comunidad", sub: "Junta directiva · Capítulos · Comités" },
  { cx: cen[1], url: "/events", label: "Eventos", sub: "Filtros · Buscador · Calendario" },
  { cx: cen[2], url: "/chapters", label: "Capítulos & Grupos", sub: "Las 6 sociedades técnicas" },
  { cx: cen[3], url: "/contact", label: "Contacto", sub: "Formulario · Mapa · Canales" },
  { cx: cen[4], url: "/join-us", label: "Únete", sub: "Pasos · Beneficios · Membresía" },
];

// Riel horizontal + bajadas (se dibujan ANTES que las cajas)
push(poly([[homeCx, homeY + homeH], [homeCx, rail1]]));
push(poly([[cen[0], rail1], [cen[4], rail1]]));
for (const n of lvl1) push(poly([[n.cx, rail1], [n.cx, l1Y]]));

for (const n of lvl1) {
  const cta = n.url === "/join-us";
  push(box(n.cx, l1Y, colw, l1H, { fill: cta ? C.deep : C.ieee }));
  push(text(n.cx, l1Y + 32, n.url, { size: 17, weight: 700, fill: "#FFFFFF", mono: true }));
  push(text(n.cx, l1Y + 57, n.label, { size: 14, fill: "#CFE4F2" }));
  push(text(n.cx, l1Y + 79, n.sub, { size: 11.5, fill: cta ? "#A9BCE8" : "#AECFE6" }));
}

// ═══ NIVEL 2 ═══
// Los eventos ya no caben uno a uno (son 26), así que esa rama muestra la
// RUTA y el volumen en vez del inventario: un mapa del sitio describe la
// estructura, no la lista de contenidos, que además cambia cada semana.
const chapters = [
  ["/chapters/pes", "PES — Power & Energy Society"],
  ["/chapters/comsoc", "ComSoc — Communications Society"],
  ["/chapters/wie", "WIE — Women in Engineering"],
  ["/chapters/cs", "CS — Computer Society"],
  ["/chapters/cis", "CIS — Computational Intelligence"],
  ["/chapters/aes", "AESS — Aerospace & Electronic Sys."],
];

const l2Y = 574, bh = 56, bgap = 15, cw = colw - 24, half = cw / 2;
const rail2 = 540;

// side: -1 espina a la izquierda, +1 a la derecha (deja libre el canal central)
function stack(items, cx, side) {
  const spineX = cx + side * (half + 26);
  const lastMid = l2Y + (items.length - 1) * (bh + bgap) + bh / 2;
  // bajada del padre → riel → espina vertical
  push(poly([[cx, l1Y + l1H], [cx, rail2], [spineX, rail2], [spineX, lastMid]]));
  let y = l2Y;
  for (const [url, label] of items) {
    const mid = y + bh / 2;
    const edge = cx + side * half; // borde de la caja del lado de la espina
    push(poly([[spineX, mid], [edge, mid]]));
    push(box(cx, y, cw, bh, { fill: C.soft, stroke: C.ieee, sw: 1.6, r: 9 }));
    push(text(cx, y + 23, url, { size: 13, weight: 700, fill: C.ieee, mono: true }));
    push(text(cx, y + 42, clip(label, 38), { size: 12.5, fill: C.muted }));
    y += bh + bgap;
  }
  return y - bgap;
}

// ── Rama de eventos: una caja de ruta + el desglose por estado ──
const evH = 96;
const evSpine = cen[1] - (half + 26);
push(poly([[cen[1], l1Y + l1H], [cen[1], rail2], [evSpine, rail2], [evSpine, l2Y + evH / 2]]));
push(poly([[evSpine, l2Y + evH / 2], [cen[1] - half, l2Y + evH / 2]]));
push(box(cen[1], l2Y, cw, evH, { fill: C.soft, stroke: C.ieee, sw: 1.6, r: 9 }));
push(text(cen[1], l2Y + 30, "/events/[slug]", { size: 15, weight: 700, fill: C.ieee, mono: true }));
push(text(cen[1], l2Y + 54, "26 páginas · una por evento", { size: 12.5, fill: C.muted }));
push(text(cen[1], l2Y + 76, "11 próximos  ·  15 realizados", { size: 12.5, weight: 700, fill: C.ieee }));

// Ejemplos concretos, para que la ruta no quede abstracta
const ejemplos = ["rnr-2026", "student-hack-cali", "ieee-day-2026", "testlab-2026", "ellas-transforman"];
let ey = l2Y + evH + 26;
push(text(cen[1], ey, "por ejemplo:", { size: 11.5, weight: 600, fill: C.muted }));
ejemplos.forEach((e, i) => {
  push(text(cen[1], ey + 22 + i * 20, "/events/" + e, { size: 12, fill: C.ieee, mono: true }));
});
const evBot = ey + 22 + (ejemplos.length - 1) * 20;

const chBot = stack(chapters, cen[2], +1);

push(text(cen[1], evBot + 30, "generadas desde events.ts", { size: 12.5, weight: 700, fill: C.teal }));
push(text(cen[2], chBot + 26, "6 páginas generadas desde chapters.ts", { size: 12.5, weight: 700, fill: C.teal }));

// ═══ ENLACE CRUZADO (canal central libre) ═══
const xA = cen[1] + half, xB = cen[2] - half;
const yA = l2Y + evH / 2;
const yB = l2Y + 4 * (bh + bgap) + bh / 2;
const mx = (xA + xB) / 2;
push(`<path d="M ${xA} ${yA} C ${mx + 26} ${yA + 40}, ${mx - 26} ${yB - 40}, ${xB} ${yB}" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="6 5"/>`);
push(`<circle cx="${xA}" cy="${yA}" r="4.5" fill="${C.teal}"/><circle cx="${xB}" cy="${yB}" r="4.5" fill="${C.teal}"/>`);

// ═══ PIE ═══
const footY = H - 174;
push(`<rect x="60" y="${footY}" width="${W - 120}" height="128" rx="12" fill="${C.band}" stroke="${C.line}" stroke-width="1.5"/>`);
push(text(90, footY + 32, "PÁGINAS DE SISTEMA", { size: 12, weight: 700, fill: C.muted, anchor: "start", ls: 0.8 }));
let sy = footY + 58;
for (const [u, d] of [
  ["/404", "Página no encontrada (noindex)"],
  ["/robots.txt", "Permisos de rastreo"],
  ["/sitemap-index.xml", "Mapa XML para buscadores"],
]) {
  push(text(90, sy, u, { size: 13, weight: 700, fill: C.ieee, anchor: "start", mono: true }));
  push(text(276, sy, d, { size: 12.5, fill: C.muted, anchor: "start" }));
  sy += 22;
}

const lx = 880;
push(text(lx, footY + 32, "CÓMO SE LEE", { size: 12, weight: 700, fill: C.muted, anchor: "start", ls: 0.8 }));
let ly = footY + 54;
const legend = [
  ["ieee", "Página fija, escrita a mano"],
  ["deep", "Llamado a la acción — accesible desde el navbar en todas las páginas"],
  ["soft", "Página generada automáticamente desde un archivo de datos"],
  ["dash", "Enlaces cruzados: cada evento enlaza a sus capítulos organizadores y viceversa"],
];
for (const [k, label] of legend) {
  if (k === "ieee") push(`<rect x="${lx}" y="${ly - 11}" width="26" height="15" rx="4" fill="${C.ieee}"/>`);
  if (k === "deep") push(`<rect x="${lx}" y="${ly - 11}" width="26" height="15" rx="4" fill="${C.deep}"/>`);
  if (k === "soft") push(`<rect x="${lx}" y="${ly - 11}" width="26" height="15" rx="4" fill="${C.soft}" stroke="${C.ieee}" stroke-width="1.6"/>`);
  if (k === "dash") push(`<line x1="${lx}" y1="${ly - 4}" x2="${lx + 26}" y2="${ly - 4}" stroke="${C.teal}" stroke-width="2" stroke-dasharray="6 5"/>`);
  push(text(lx + 40, ly, label, { size: 12.5, fill: C.muted, anchor: "start" }));
  ly += 22;
}

push(`<rect x="0" y="${H - 6}" width="${W}" height="6" fill="${C.ieee}"/>`);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${P.join("")}</svg>`;

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "mapa-del-sitio.svg"), svg, "utf8");
await sharp(Buffer.from(svg), { density: 220 })
  .resize({ width: Math.round(W * 1.6) })
  .png()
  .toFile(path.join(OUT, "mapa-del-sitio.png"));

const st = fs.statSync(path.join(OUT, "mapa-del-sitio.png"));
console.log("PNG:", Math.round(W * 1.6), "px ·", (st.size / 1024).toFixed(0), "KB");
