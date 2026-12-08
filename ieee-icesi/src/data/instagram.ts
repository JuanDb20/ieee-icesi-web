// src/data/instagram.ts
// Últimos posts de @ieeeicesi para la sección "En Instagram" del inicio.
//
// Dos formas de llenarla (se usa la primera que funcione):
//
// 1) AUTOMÁTICA — variable de entorno INSTAGRAM_TOKEN en Cloudflare
//    (Settings → Variables and secrets → Build). Es un token de la
//    "Instagram API with Instagram Login" de la cuenta @ieeeicesi
//    (cuenta profesional: Empresa o Creador). En cada build se consultan
//    los últimos posts; como hay un rebuild diario (rebuild-diario.yml),
//    la sección se actualiza sola cada día.
//    El token dura 60 días: renuévalo con
//    https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=TOKEN
//
// 2) MANUAL — pega los enlaces de los posts en MANUAL_POSTS (el más reciente
//    primero). Se muestran con el embed oficial de Instagram.
//
// Si no hay ninguna de las dos, la sección muestra solo el enlace al perfil.

export const INSTAGRAM_PROFILE = "https://www.instagram.com/ieeeicesi/";
export const INSTAGRAM_HANDLE = "@ieeeicesi";
const HOW_MANY = 3;

/** Enlaces de posts o reels, p. ej. "https://www.instagram.com/p/ABC123/". */
const MANUAL_POSTS: string[] = [
  "https://www.instagram.com/p/Df8JYSvm2YX/", // colaboración con @universidad_icesi
  "https://www.instagram.com/p/Df7yD_3nyZt/",
  "https://www.instagram.com/p/Df5nrlSn1ey/",
];

export interface InstagramPost {
  permalink: string;
  image?: string;
  caption?: string;
  date?: string;
  isVideo?: boolean;
}

async function fetchFromApi(token: string): Promise<InstagramPost[]> {
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=${HOW_MANY}&access_token=${encodeURIComponent(token)}`;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { data?: any[] };
    return (json.data ?? []).slice(0, HOW_MANY).map((m) => ({
      permalink: m.permalink,
      image: m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url,
      caption: m.caption,
      date: m.timestamp,
      isVideo: m.media_type === "VIDEO",
    }));
  } finally {
    clearTimeout(t);
  }
}

async function load(): Promise<{ mode: "api" | "embed" | "none"; posts: InstagramPost[] }> {
  const token = process.env.INSTAGRAM_TOKEN;
  if (token) {
    try {
      const posts = await fetchFromApi(token);
      if (posts.length) return { mode: "api", posts };
    } catch (err) {
      console.warn(`[instagram] No se pudo consultar la API (${(err as Error).message}); uso la lista manual.`);
    }
  }
  if (MANUAL_POSTS.length) {
    return { mode: "embed", posts: MANUAL_POSTS.slice(0, HOW_MANY).map((permalink) => ({ permalink })) };
  }
  return { mode: "none", posts: [] };
}

export const instagram = await load();
