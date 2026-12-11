/**
 * Cliente de los formularios de la rama (Apps Script).
 * - getStatus(): estado de las convocatorias, leído de la pestaña Config.
 * - send(): envía un formulario. Va como text/plain para evitar el preflight CORS.
 */
export interface ConvStatus {
  miembros: {
    abierta: boolean;
    cierre: string;
    texto: string;
    /** Estado por unidad. Si no viene (backend anterior), todas cuentan como abiertas. */
    unidades?: { slug: string; estado: "abierta" | "cerrada" | "pronto" }[];
  };
  junta: { abierta: boolean; cierre: string; unidades: { slug: string; cargos: string[] }[] };
}

let cache: Promise<ConvStatus | null> | null = null;

export function getStatus(endpoint: string): Promise<ConvStatus | null> {
  if (!endpoint) return Promise.resolve(null);
  cache ??= fetch(endpoint, { method: "GET" })
    .then((r) => r.json())
    .then((j) => (j && j.ok ? (j.estado as ConvStatus) : null))
    .catch(() => null);
  return cache;
}

export async function send(endpoint: string, data: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  try {
    const r = await fetch(endpoint, { method: "POST", body: JSON.stringify(data) });
    return await r.json();
  } catch {
    return { ok: false, error: "red" };
  }
}

export const ERRORS: Record<string, string> = {
  cerrada: "La convocatoria se cerró mientras llenabas el formulario.",
  datos: "Revisa tu nombre y tu correo.",
  autorizacion: "Necesitamos tu autorización para tratar tus datos.",
  archivo: "La hoja de vida debe ser un PDF de máximo 5 MB.",
  capitulo: "Una de las unidades que elegiste cerró sus inscripciones. Recarga la página.",
  cargo: "Ese cargo ya no está abierto. Recarga la página.",
  ocupado: "Hay muchos envíos al tiempo. Intenta de nuevo en un momento.",
  red: "No pudimos conectarnos. Revisa tu internet e intenta de nuevo.",
  servidor: "Algo falló de nuestro lado. Intenta de nuevo o escríbenos.",
};

/** "2027-02-15" → "15 de febrero de 2027" */
export function longDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00-05:00`);
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
}

/** Lee un form a objeto: checkboxes con el mismo name → arreglo. */
export function formData(form: HTMLFormElement): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const fd = new FormData(form);
  for (const [k, v] of fd.entries()) {
    if (v instanceof File) continue;
    const el = form.elements.namedItem(k);
    const multi = el instanceof RadioNodeList && (el[0] as HTMLInputElement)?.type === "checkbox";
    if (multi) ((out[k] as string[]) ??= []).push(String(v));
    else out[k] = String(v);
  }
  return out;
}
