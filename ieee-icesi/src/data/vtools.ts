// ============================================
// EVENTOS DESDE vTools — IEEE ICESI
// ============================================
// vTools (events.vtools.ieee.org) es donde IEEE registra los eventos de
// todas las ramas. Al compilar el sitio se consultan sus eventos y se
// suman a los de events.ts, así lo que la junta registra en vTools
// aparece solo en la web.
//
// CÓMO LOS ENCUENTRA:
//   La API pública no deja filtrar por rama sin un "feed" que hay que
//   pedirle a IEEE (mga-im@ieee.org). Mientras tanto buscamos por
//   etiqueta: los eventos etiquetados #icesi en vTools. Por eso es
//   importante que cada evento nuevo en vTools lleve la etiqueta #icesi.
//   De esos resultados solo quedan los que organiza una unidad de la
//   rama (código 02571, ver UNITS abajo), y se descartan las reuniones
//   internas (categoría Administrative o títulos con "meeting/reunión").
//
// QUÉ PASA SI vTools NO RESPONDE:
//   El sitio compila igual con los eventos de events.ts. No se rompe nada.
//
// PARA NO DUPLICAR:
//   Si un evento ya está en events.ts (con foto y textos propios), gana
//   el de events.ts. Se detecta por `vtoolsId` o por misma fecha y
//   título parecido. Si alguno se cuela repetido, ponle `vtoolsId` al
//   evento de events.ts (el número que sale en la URL de vTools,
//   events.vtools.ieee.org/m/NUMERO).
//
// Para compilar sin consultar vTools: VTOOLS=0 npm run build
// ============================================
import type { EventItem } from "./events";

const API = "https://events.vtools.ieee.org/RST/events/api/public/v8/events/list";
const QUERY = "?tags=icesi,%23icesi&span=2025-01-01T00:00:00Z~&limit=500&sort=-start-time";
const TIMEOUT_MS = 20000;

/** Unidades IEEE de la rama → slug del capítulo en chapters.ts (null = la rama). */
const UNITS: Record<string, string | null> = {
  STB02571: null, // Rama Estudiantil Icesi
  SBC02571A: "comsoc", // Communications Society (COM19)
  SBC02571B: "cs", // Computer Society (C16)
  SBC02571C: "cis", // Computational Intelligence Society (CIS11)
  SBA02571: "wie", // Women in Engineering
};

const CATEGORY: Record<string, string> = {
  "1": "Profesional",
  "2": "Técnico",
  "3": "Social",
  "4": "Administrativo",
  "5": "Humanitario",
};

const MODALITY: Record<string, EventItem["modality"]> = {
  physical: "Presencial",
  virtual: "Virtual",
  hybrid: "Híbrido",
};

const INTERNAL = /\b(meeting|meeeting|reuni[oó]n|planning)\b/i;

/** Eventos de vTools que no se deben mostrar (número de vTools). */
const HIDDEN: string[] = [];

interface VtoolsHost {
  spoid?: string;
}
interface VtoolsEvent {
  id: string;
  attributes: Record<string, any>;
  relationships?: { category?: { data?: { id?: string } | null } };
}

/** "2026-10-23T22:00:00.000Z" + offset -5 → "2026-10-23T17:00" (hora de Cali). */
function localIso(utc: string, offsetHours: number): string {
  const d = new Date(new Date(utc).getTime() + offsetHours * 3600_000);
  return d.toISOString().slice(0, 16);
}

const ENTITIES: Record<string, string> = {
  nbsp: " ", amp: "&", quot: '"', apos: "'", lt: "<", gt: ">",
  aacute: "á", eacute: "é", iacute: "í", oacute: "ó", uacute: "ú",
  Aacute: "Á", Eacute: "É", Iacute: "Í", Oacute: "Ó", Uacute: "Ú",
  ntilde: "ñ", Ntilde: "Ñ", uuml: "ü", Uuml: "Ü", iexcl: "¡", iquest: "¿",
  ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", ndash: "–", mdash: "—", hellip: "…",
};

function plainText(html: string): string {
  return (html || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/p>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name] ?? m)
    .replace(/\s+/g, " ")
    .trim();
}

const titleCase = (s: string) =>
  s.split(" ").map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");

/** Primeras frases hasta ~220 caracteres, sin cortar palabras. */
function summary(text: string, max = 220): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

function unitOf(a: Record<string, any>): string | undefined {
  const hosts: VtoolsHost[] = [a["primary-host"], ...(a.cohosts || [])];
  return hosts.map((h) => h?.spoid).find((s): s is string => !!s && s in UNITS);
}

export function mapVtoolsEvent(e: VtoolsEvent): EventItem | null {
  const a = e.attributes;
  const unit = unitOf(a);
  if (!unit) return null;
  if (a.cancelled || a.publish === false) return null;
  const cat = e.relationships?.category?.data?.id ?? "";
  if (cat === "4" || INTERNAL.test(a.title || "") || HIDDEN.includes(String(e.id))) return null;

  const offset = a["time-zone"]?.["utc-offset"] ?? -5;
  const where =
    a["location-type"] === "virtual"
      ? "Virtual"
      : [a.building, a["room-number"], a.city && titleCase(String(a.city).trim())]
          .filter(Boolean)
          .join(", ") || "Universidad Icesi, Cali";
  const chapter = UNITS[unit];

  return {
    slug: `vtools-${e.id}`,
    vtoolsId: String(e.id),
    vtoolsUrl: a.link || `https://events.vtools.ieee.org/m/${e.id}`,
    title: (a.title || "").trim(),
    date: localIso(a["start-time"], offset),
    endDate: a["end-time"] ? localIso(a["end-time"], offset) : undefined,
    location: where,
    description: summary(plainText(a.description)),
    image: a.image || "/og-default.jpg",
    type: CATEGORY[cat],
    modality: MODALITY[a["location-type"]],
    organizers: chapter ? [chapter] : undefined,
    registerUrl: a["registration-url"] || a.link || undefined,
  };
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

/**
 * Quita las sub-sesiones: si "IEEE DAY - IEEE WEEK DAY 1" existe, las
 * "IEEE DAY - IEEE WEEK DAY 1 - ROS Workshop" del mismo día no salen aparte.
 */
export function dropSubSessions(list: EventItem[]): EventItem[] {
  return list.filter(
    (e) =>
      !list.some(
        (p) =>
          p !== e &&
          p.date.slice(0, 10) === e.date.slice(0, 10) &&
          e.title.toLowerCase().startsWith(p.title.toLowerCase() + " - "),
      ),
  );
}

/** ¿El evento de vTools ya está en events.ts? */
export function isDuplicate(v: EventItem, local: EventItem[]): boolean {
  return local.some((l) => {
    if (l.vtoolsId && l.vtoolsId === v.vtoolsId) return true;
    if (l.date.slice(0, 10) !== v.date.slice(0, 10)) return false;
    const a = new Set(norm(l.title));
    const b = norm(v.title);
    return b.some((w) => a.has(w));
  });
}

export async function loadVtoolsEvents(local: EventItem[]): Promise<EventItem[]> {
  if (process.env.VTOOLS === "0") return [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    const res = await fetch(API + QUERY, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { data?: VtoolsEvent[] };
    const mapped = dropSubSessions(
      (json.data || []).map(mapVtoolsEvent).filter((e): e is EventItem => e !== null),
    ).filter((e) => !isDuplicate(e, local));
    console.log(`[vtools] ${mapped.length} eventos agregados desde vTools`);
    return mapped;
  } catch (err) {
    console.warn(`[vtools] No se pudo consultar vTools (${(err as Error).message}); se usan solo los eventos de events.ts`);
    return [];
  }
}
